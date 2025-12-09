import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@app/router';
import { ErrorBoundary } from '@app/providers/ErrorBoundary';
import { ThemeProvider } from '@app/providers/ThemeProvider';
import '../index.css';

export default function AppBootstrap() {
  return (
    <React.StrictMode>
      <ErrorBoundary>
        <ThemeProvider>
          <RouterProvider router={router} />
        </ThemeProvider>
      </ErrorBoundary>
    </React.StrictMode>
  );
}