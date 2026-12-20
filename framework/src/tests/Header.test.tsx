import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Header } from '../components/Header';

describe('Header', () => {
  it('рендерит логотип с alt-текстом', () => {
    render(<Header />);
    expect(screen.getByAltText('ОТЕЛЬ ГРАНД БУДАПЕШТ')).toBeInTheDocument();
  });
});