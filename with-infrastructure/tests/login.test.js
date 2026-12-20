import { describe, it, expect, beforeEach } from 'vitest';
import { vi } from 'vitest';

beforeEach(async () => {
  localStorage.clear();
  sessionStorage.clear();
  document.body.innerHTML = `
    <form id="auth-form">
      <input type="text" class="field">
      <input type="text" class="password">
      <a href="#" class="link-forgot">Забыли?</a>
      <label class="remember"><input type="checkbox"></label>
      <button type="button" class="btn-login">Войти</button>
      <button type="button" class="btn-google">Google</button>
    </form>
  `;
  vi.resetModules();
  await import('../third.js');
});

const emailInput = () => document.querySelector('.field');
const passwordInput = () => document.querySelector('.password');
const rememberBox = () => document.querySelector('.remember input');
const loginButton = () => document.querySelector('.btn-login');
const messageBox = () => document.querySelector('.form-message');

describe('Логика входа handleLogin', () => {
  it('пустой логин - ошибка', () => {
    loginButton().click();
    expect(messageBox().textContent).toContain('Введите почту');
  });

  it('неверный формат логина - ошибка', () => {
    emailInput().value = 'abc';
    loginButton().click();
    expect(messageBox().textContent).toContain('email');
  });

  it('пустой пароль - ошибка', () => {
    emailInput().value = 'rana@example.com';
    loginButton().click();
    expect(messageBox().textContent).toContain('Введите пароль');
  });

  it('слабый пароль - ошибка', () => {
    emailInput().value = 'rana@example.com';
    passwordInput().value = 'short1';
    loginButton().click();
    expect(messageBox().textContent).toContain('Пароль');
  });

  it('неверная пара - ошибка', () => {
    emailInput().value = 'rana@example.com';
    passwordInput().value = 'wrong12345';
    loginButton().click();
    expect(messageBox().textContent).toContain('Неверный');
  });

  it('верная пара - вход', () => {
    emailInput().value = 'rana@example.com';
    passwordInput().value = 'budapest2026';
    loginButton().click();
    expect(messageBox().textContent).toContain('Добро пожаловать');
  });

  it('верная пара без галочки - не запоминать', () => {
    emailInput().value = 'rana@example.com';
    passwordInput().value = 'budapest2026';
    loginButton().click();
    expect(sessionStorage.getItem('hotel-login')).toBe('rana@example.com');
    expect(localStorage.getItem('hotel-login')).toBeNull();
  });

  it('верная пара с галочкой - запоминать', () => {
    emailInput().value = 'rana@example.com';
    passwordInput().value = 'budapest2026';
    rememberBox().checked = true;
    loginButton().click();
    expect(localStorage.getItem('hotel-login')).toBe('rana@example.com');
  });
});