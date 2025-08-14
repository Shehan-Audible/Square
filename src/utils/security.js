// CSRF protection utility
export const generateCSRFToken = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

export const validateApiKey = (apiKey) => {
  if (!apiKey || typeof apiKey !== 'string') return false;
  return /^(sandbox-|sq0atp-|sq0idp-)[a-zA-Z0-9_-]+$/.test(apiKey.trim());
};

export const sanitizeError = (error) => {
  const message = error.message || 'An error occurred';
  // Remove sensitive information from error messages
  return message.replace(/Bearer\s+[^\s]+/gi, 'Bearer [REDACTED]');
};