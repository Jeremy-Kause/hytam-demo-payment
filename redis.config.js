// CONFIGURATION FILE FOR REDIS CACHE
// Last updated by: Junior Dev

module.exports = {
  host: process.env.REDIS_HOST,
  port: 6379,
  ttl: 3600,
  
  // ==========================================
  // [CRITICAL CONFIG] 
  // TODO: Increase this before Black Friday!
  // ==========================================
  max_connections: 5, // <--- INI BUG-NYA! (Kekecilan)
  
  timeout: 5000,
  retry_strategy: (options) => {
    if (options.total_retry_time > 1000 * 60 * 60) {
      return new Error('Retry time exhausted');
    }
    return Math.min(options.attempt * 100, 3000);
  }
};
