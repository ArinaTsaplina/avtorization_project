/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { EasterEgg } from '../components/EasterEgg';

describe('EasterEgg', () => {
  it('показывает текст завещания по клику', async () => {
    render(<EasterEgg />);
    const text = screen.getByText(/ПОСЛЕДНЯЯ ВОЛЯ/);
    expect(text.hidden).toBe(true);
    await userEvent.click(screen.getByTitle('Тс... нажми на меня'));
    expect(text.hidden).toBe(false);
  });
});