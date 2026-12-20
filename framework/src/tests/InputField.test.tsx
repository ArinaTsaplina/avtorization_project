import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { InputField } from '../components/InputField';

describe('InputField', () => {
  it('показывает значение и вызывает onChange при вводе', async () => {
    const onChange = vi.fn();
    render(
      <InputField id="email" type="text" className="field" placeholder="email" value="" onChange={onChange} />
    );
    await userEvent.type(screen.getByPlaceholderText('email'), 'a');
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('рендерит переданное value', () => {
    render(
      <InputField id="email" type="text" className="field" placeholder="email" value="rana@example.com" onChange={() => {}} />
    );
    expect(screen.getByPlaceholderText('email')).toHaveValue('rana@example.com');
  });
});