import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { AuthForm } from '../components/AuthForm';
import { useAuthStore } from '../store/authStore';

describe('AuthForm', () => {
  beforeEach(() => {
    useAuthStore.setState({ email: '', password: '', remember: false, message: '', messageType: 'info' });
    localStorage.clear();
    sessionStorage.clear();
    render(<AuthForm />);
  });

  it('пустой логин → сообщение о вводе', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(screen.getByText('Введите почту или телефон.')).toBeInTheDocument();
  });

  it('верные данные → приветствие и логин в sessionStorage', async () => {
    await userEvent.type(screen.getByPlaceholderText('Введите почту или телефон'), 'rana@example.com');
    await userEvent.type(screen.getByPlaceholderText('Введите пароль'), 'budapest2026');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(screen.getByText(/Добро пожаловать/)).toBeInTheDocument();
    expect(sessionStorage.getItem('hotel-login')).toBe('rana@example.com');
    expect(localStorage.getItem('hotel-login')).toBeNull();
  });

  it('галка «Запомнить» → логин в localStorage', async () => {
    await userEvent.type(screen.getByPlaceholderText('Введите почту или телефон'), 'rana@example.com');
    await userEvent.type(screen.getByPlaceholderText('Введите пароль'), 'budapest2026');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(localStorage.getItem('hotel-login')).toBe('rana@example.com');
  });
});