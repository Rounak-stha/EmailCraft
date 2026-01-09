import type { EmailTheme } from './types';

export const defaultTheme: EmailTheme = {
  id: 'default',
  name: 'Default',
  colors: {
    primary: '#000000',
    secondary: '#6B7280',
    neutral: '#F3F4F6',
    background: '#FFFFFF',
    text: '#111827',
  },
  typography: {
    fontFamily:
      '"Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    baseFontSize: '16px',
    h1FontSize: '32px',
    h2FontSize: '24px',
    h3FontSize: '20px',
    lineHeight: '1.6',
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '32px',
  },
  button: {
    backgroundColor: '#000000',
    textColor: '#FFFFFF',
    borderRadius: '6px',
    padding: '12px 24px',
  },
  divider: {
    color: '#E5E7EB',
    thickness: '1px',
  },
};

export const marketingTheme: EmailTheme = {
  id: 'marketing',
  name: 'Marketing',
  colors: {
    primary: '#2563EB',
    secondary: '#64748B',
    neutral: '#F1F5F9',
    background: '#FFFFFF',
    text: '#0F172A',
  },
  typography: {
    fontFamily:
      '"Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    baseFontSize: '16px',
    h1FontSize: '36px',
    h2FontSize: '28px',
    h3FontSize: '22px',
    lineHeight: '1.65',
  },
  spacing: {
    small: '12px',
    medium: '24px',
    large: '48px',
  },
  button: {
    backgroundColor: '#2563EB',
    textColor: '#FFFFFF',
    borderRadius: '8px',
    padding: '14px 28px',
  },
  divider: {
    color: '#E2E8F0',
    thickness: '1px',
  },
};

export const transactionalTheme: EmailTheme = {
  id: 'transactional',
  name: 'Transactional',
  colors: {
    primary: '#059669',
    secondary: '#6B7280',
    neutral: '#F9FAFB',
    background: '#FFFFFF',
    text: '#111827',
  },
  typography: {
    fontFamily:
      '"Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    baseFontSize: '15px',
    h1FontSize: '28px',
    h2FontSize: '22px',
    h3FontSize: '18px',
    lineHeight: '1.6',
  },
  spacing: {
    small: '8px',
    medium: '16px',
    large: '24px',
  },
  button: {
    backgroundColor: '#059669',
    textColor: '#FFFFFF',
    borderRadius: '4px',
    padding: '10px 20px',
  },
  divider: {
    color: '#E5E7EB',
    thickness: '1px',
  },
};

export const defaultThemes: EmailTheme[] = [defaultTheme, marketingTheme, transactionalTheme];
