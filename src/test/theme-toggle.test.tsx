import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ThemeToggle } from '@/components/profile/theme-toggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    delete document.documentElement.dataset['theme'];
    window.localStorage.clear();
  });

  it('defaults to light mode and toggles to dark mode with persistence', () => {
    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: 'Switch to dark mode' });
    expect(button).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(button);

    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(window.localStorage.getItem('theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('restores dark mode when already applied on the document root', () => {
    document.documentElement.dataset['theme'] = 'dark';
    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: 'Switch to light mode' });
    fireEvent.click(button);

    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(window.localStorage.getItem('theme')).toBe('light');
  });
});
