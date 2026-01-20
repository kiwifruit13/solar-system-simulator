/**
 * WebGPU 计算着色器：并行计算行星轨道
 * 输入：行星轨道参数数组
 * 输出：行星当前位置数组
 */

// 轨道参数结构体
struct OrbitParams {
    a: f32,          // 半长轴
    e: f32,          // 离心率
    i: f32,          // 轨道倾角（弧度）
    omega: f32,      // 升交点赤经（弧度）
    w: f32,          // 近日点幅角（弧度）
    M0: f32,         // 初始平近点角（弧度）
    period: f32,     // 公转周期（天）
};

// 位置输出结构体
struct PlanetPosition {
    x: f32,
    y: f32,
    z: f32,
};

// 存储缓冲区绑定
@group(0) @binding(0) var<storage, read> orbitParams: array<OrbitParams>;
@group(0) @binding(1) var<storage, write> positions: array<PlanetPosition>;

// 全局时间（秒）
@group(0) @binding(2) var<uniform> time: f32;

// 计算行星位置的主函数
fn computePlanetPosition(params: OrbitParams, t: f32) -> PlanetPosition {
    // 1. 计算平近点角 M = M0 + (2π*t)/period
    let M = params.M0 + (2.0 * 3.141592653589793 * t) / params.period;
    
    // 2. 迭代求解偏近点角 E (开普勒方程：E - e*sinE = M)
    var E = M;
    for (var i: i32 = 0; i < 10; i = i + 1) {
        E = M + params.e * sin(E);
    }
    
    // 3. 计算真近点角 v
    let v = 2.0 * atan2(
        sqrt(1.0 + params.e) * sin(E / 2.0),
        sqrt(1.0 - params.e) * cos(E / 2.0)
    );
    
    // 4. 计算轨道半径 r
    let r = params.a * (1.0 - params.e * cos(E));
    
    // 5. 转换为三维坐标（J2000坐标系）
    let cosOmega = cos(params.omega);
    let sinOmega = sin(params.omega);
    let cosWv = cos(params.w + v);
    let sinWv = sin(params.w + v);
    let cosI = cos(params.i);
    let sinI = sin(params.i);
    
    let x = r * (cosOmega * cosWv - sinOmega * sinWv * cosI);
    let y = r * (sinOmega * cosWv + cosOmega * sinWv * cosI);
    let z = r * (sinWv * sinI);
    
    return PlanetPosition(x, y, z);
}

// 计算着色器入口函数（每个行星对应一个线程）
@compute @workgroup_size(1)
fn compute(@builtin(global_invocation_id) id: vec3<u32>) {
    let index = id.x;
    let t = time / 86400.0; // 转换为天
    positions[index] = computePlanetPosition(orbitParams[index], t);
}
