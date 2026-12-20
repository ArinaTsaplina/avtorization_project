import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Message } from '../components/Message';

describe('Message', () => {
  it('пустой при отсутствии текста', () => {
    const { container } = render(<Message text="" type="info" />);
    expect(container.querySelector('.form-message')).toBeEmptyDOMElement();
  });

  it('рендерит текст с классом типа', () => {
    render(<Message text="Ошибка" type="error" />);
    expect(screen.getByText('Ошибка')).toHaveClass('form-message-error');
  });
});