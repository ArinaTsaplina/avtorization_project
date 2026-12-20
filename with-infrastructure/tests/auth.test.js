import { describe, it, expect } from 'vitest';
import { isEmail, isPhone, isPasswordValid, normalizeLogin } from '../third.js';

describe('Валидация email', () => {
  it('принимает корректный email', () => {
    expect(isEmail('rana@example.com')).toBe(true);
  });
  it('отклоняет без @', () => {
    expect(isEmail('ranaexample.com')).toBe(false);
  });
  it('отклоняет без точки после @', () => {
    expect(isEmail('rana@example')).toBe(false);
  });
  it('отклоняет пустую строку', () => {
    expect(isEmail('')).toBe(false);
  });
});

describe('Валидация телефона', () => {
  it('принимает 11 цифр с символами', () => {
    expect(isPhone('+7 (999) 123-45-67')).toBe(true);
  });
  it('принимает 11 цифр без символов', () => {
    expect(isPhone('79991234567')).toBe(true);
  });
  it('отклоняет 10 цифр', () => {
    expect(isPhone('+7 999 123-45-6')).toBe(false);
  });
  it('отклоняет 12 цифр', () => {
    expect(isPhone('+7 999 123-45-678')).toBe(false);
  });
});

describe('Валидация пароля', () => {
  it('принимает 8+ символов с цифрой', () => {
    expect(isPasswordValid('budapest2026')).toBe(true);
  });
  it('отклоняет короче 8', () => {
    expect(isPasswordValid('short1')).toBe(false);
  });
  it('отклоняет без цифр', () => {
    expect(isPasswordValid('budapest')).toBe(false);
  });
  it('отклоняет пустой', () => {
    expect(isPasswordValid('')).toBe(false);
  });
});

describe('Нормализация логина', () => {
  it('email к нижнему регистру', () => {
    expect(normalizeLogin('Rana@Example.COM')).toBe('rana@example.com');
  });
  it('телефон только цифры', () => {
    expect(normalizeLogin('+7 (999) 123-45-67')).toBe('79991234567');
  });
  it('убирает пробелы по краям', () => {
    expect(normalizeLogin('  rana@example.com  ')).toBe('rana@example.com');
  });
});