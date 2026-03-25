// Custom validation functions for React Hook Form
export const validateEmail = (value) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value) || 'Invalid email address';
};

export const validatePassword = (value) => {
  if (value.length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Z]/.test(value)) return 'Password must contain uppercase letter';
  if (!/\d/.test(value)) return 'Password must contain number';
  return true;
};

export const validateName = (value) => {
  if (value.trim().length < 2) return 'Name must be at least 2 characters';
  return true;
};

export const validatePasswordMatch = (password, confirmPassword) => {
  return password === confirmPassword || 'Passwords do not match';
};