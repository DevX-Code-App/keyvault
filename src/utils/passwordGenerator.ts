export const generateStrongPassword = (length: number = 16): string => {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  const allChars = lowercase + uppercase + numbers + symbols;
  let password = '';
  
  // Ensure at least one of each type
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  // Fill the rest randomly
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  // Shuffle the password
  return password.split('').sort(() => Math.random() - 0.5).join('');
};

export const checkPasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
  if (password.length < 8) return 'weak';
  
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);
  
  const criteriaCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;
  
  if (password.length >= 12 && criteriaCount >= 3) return 'strong';
  if (password.length >= 8 && criteriaCount >= 2) return 'medium';
  return 'weak';
};

export const generateTOTP = (secret: string): string => {
  // Simple mock TOTP generation (in production, use a proper library)
  const timeStep = Math.floor(Date.now() / 30000);
  const hash = (timeStep + secret).split('').reduce((acc, char) => {
    return ((acc << 5) - acc) + char.charCodeAt(0);
  }, 0);
  
  const code = Math.abs(hash % 1000000).toString().padStart(6, '0');
  return code;
};

export const formatTOTPCode = (code: string): string => {
  return `${code.slice(0, 3)} ${code.slice(3)}`;
};

export const getTimeUntilNextCode = (): number => {
  return 30 - (Math.floor(Date.now() / 1000) % 30);
};
