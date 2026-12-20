import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Footer } from '../components/Footer';

describe('Footer', () => {
  it('рендерит текст подвала', () => {
    render(<Footer />);
    expect(screen.getByText('Пермь, 2026')).toBeInTheDocument();
  });
});