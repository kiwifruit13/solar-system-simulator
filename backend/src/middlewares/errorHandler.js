const errorHandler = (err, req, res, next) => {
  console.error('错误:', err);

  if (err.code === '23505') {
    return res.status(409).json({
      error: '数据已存在',
      details: err.detail
    });
  }

  if (err.code === '23503') {
    return res.status(400).json({
      error: '关联数据不存在',
      details: err.detail
    });
  }

  res.status(err.status || 500).json({
    error: err.message || '服务器内部错误',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
