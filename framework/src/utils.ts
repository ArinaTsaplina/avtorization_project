export const CORRECT_LOGIN = 'rana@example.com';
export const CORRECT_PASSWORD = 'budapest2026';
export const STORAGE_KEY = 'hotel-login';

export function isEmail(value: string): boolean {
  const at = value.indexOf('@');
  const dot = value.indexOf('.', at + 1);
  return at > 0 && dot > at + 1 && dot < value.length - 1;
}

export function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length === 11;
}

export function isPasswordValid(value: string): boolean {
  return value.length >= 8 && value.split('').some((ch) => ch >= '0' && ch <= '9');
}

export function normalizeLogin(value: string): string {
  const cleaned = value.trim().toLowerCase();
  return isPhone(cleaned) ? cleaned.replace(/\D/g, '') : cleaned;
}