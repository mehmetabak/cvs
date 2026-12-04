import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import TranslateTree from './TranslateTree';

describe('TranslateTree', () => {
  it('translates nested UI text and accessible attributes', () => {
    render(
      <TranslateTree language="en">
        <div>
          <button aria-label="Takvime Nasıl Eklenir?">Ders Programı</button>
          <input placeholder="Ders, hoca veya konu ara..." />
        </div>
      </TranslateTree>
    );

    expect(screen.getByRole('button', { name: 'How to add to your calendar' }))
      .toHaveTextContent('Course Schedule');
    expect(screen.getByPlaceholderText('Search courses, instructors, or subjects...')).toBeInTheDocument();
  });

  it('leaves the Turkish interface unchanged', () => {
    render(
      <TranslateTree language="tr">
        <button>Program & Takvim</button>
      </TranslateTree>
    );

    expect(screen.getByRole('button', { name: 'Program & Takvim' })).toBeInTheDocument();
  });
});
