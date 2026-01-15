import type { ReactNode } from 'react';
import { AppThemeProvider } from '@repo/ui/theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  return <AppThemeProvider>{children}</AppThemeProvider>;
}
