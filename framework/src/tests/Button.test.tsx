import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '../components/Button';

describe('Button', () => {
  it('рендерит текст кнопки', () => {
    render(<Button text="Войти" className="btn-login" />);
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument();
  });

  it('вызывает onClick при клике', async () => {
    const onClick = vi.fn();
    render(<Button text="Войти" className="btn-login" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});