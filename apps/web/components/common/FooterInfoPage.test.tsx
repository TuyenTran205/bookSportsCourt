// @vitest-environment jsdom
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';

import { FooterInfoPage } from './FooterInfoPage';

vi.mock('next-intl', () => ({
  useTranslations: (namespace: string) => (key: string) => {
    if (namespace === 'common' && key === 'goHome') return 'Về trang chủ';
    if (namespace === 'infoPage' && key === 'eyebrow') return 'Thông tin & chính sách';
    if (namespace === 'infoPage' && key === 'contentsTitle') return 'Nội dung trang';
    return key;
  },
}));

describe('FooterInfoPage', () => {
  afterEach(cleanup);

  it('renders each separated section paragraph as its own paragraph', () => {
    render(
      <FooterInfoPage
        title="Chính sách"
        intro="Thông tin giới thiệu."
        sections={[
          {
            heading: 'Quy định',
            body: 'Đoạn thứ nhất.\n\nĐoạn thứ hai.',
          },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Chính sách' })).toBeDefined();
    expect(screen.getByRole('heading', { name: /Quy định/ })).toBeDefined();
    expect(screen.getByRole('navigation', { name: 'Nội dung trang' })).toBeDefined();
    expect(screen.getByRole('link', { name: /Quy định/ }).getAttribute('href')).toBe(
      '#info-section-1',
    );
    expect(screen.getByText('Đoạn thứ nhất.').tagName).toBe('P');
    expect(screen.getByText('Đoạn thứ hai.').tagName).toBe('P');
  });
});
