import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import HomeIcon from '@mui/icons-material/Home';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';

type Props = { children: React.ReactNode };
type State = { hasError: boolean; error?: Error };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error) { 
    return { hasError: true, error }; 
  }

  componentDidCatch(err: unknown, errorInfo: React.ErrorInfo) { 
    console.error('ErrorBoundary caught an error:', err, errorInfo); 
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container 
          maxWidth="md" 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            minHeight: '100vh',
            py: 4
          }}
        >
          <Paper 
            elevation={8}
            sx={{ 
              p: 5, 
              borderRadius: 3,
              textAlign: 'center',
              background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e7f1 100%)',
              border: '1px solid rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(10px)',
              animation: 'fadeIn 0.5s ease-in-out',
              '@keyframes fadeIn': {
                '0%': { opacity: 0, transform: 'translateY(20px)' },
                '100%': { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            <Box sx={{ position: 'relative' }}>
              <ErrorOutlineIcon 
                sx={{ 
                  fontSize: 80, 
                  color: 'error.main', 
                  opacity: 0.1,
                  position: 'absolute',
                  top: -40,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 0
                }} 
              />
              <ReportProblemIcon 
                sx={{ 
                  fontSize: 60, 
                  color: 'warning.main', 
                  mb: 2,
                  position: 'relative',
                  zIndex: 1
                }} 
              />
            </Box>

            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: 700, 
                mb: 2,
                color: 'text.primary',
                background: 'linear-gradient(45deg, #f44336 30%, #ff9800 90%)',
                backgroundClip: 'text',
                textFillColor: 'transparent',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Something Went Wrong
            </Typography>

            <Typography 
              variant="body1" 
              sx={{ 
                mb: 4, 
                color: 'text.secondary',
                maxWidth: '400px',
                mx: 'auto',
                lineHeight: 1.6
              }}
            >
              We encountered an unexpected error. This might be a temporary issue, 
              or something might need fixing.
            </Typography>

            {this.state.error && (
              <Paper 
                variant="outlined" 
                sx={{ 
                  p: 2, 
                  mb: 3, 
                  borderRadius: 2,
                  backgroundColor: 'rgba(0, 0, 0, 0.03)',
                  textAlign: 'left',
                  maxHeight: '120px',
                  overflow: 'auto'
                }}
              >
                <Typography variant="caption" color="error">
                  Error: {this.state.error.message || 'Unknown error'}
                </Typography>
              </Paper>
            )}

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                startIcon={<RefreshIcon />}
                onClick={this.handleReset}
                sx={{
                  px: 4,
                  py: 1.2,
                  borderRadius: 2,
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  '&:hover': {
                    boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Try Again
              </Button>
              
              <Button
                variant="outlined"
                startIcon={<HomeIcon />}
                onClick={this.handleGoHome}
                sx={{
                  px: 4,
                  py: 1.2,
                  borderRadius: 2,
                  fontWeight: 600,
                  borderWidth: 2,
                  '&:hover': {
                    borderWidth: 2,
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Go Home
              </Button>
            </Box>

            <Typography 
              variant="caption" 
              sx={{ 
                display: 'block', 
                mt: 4, 
                color: 'text.secondary',
                fontStyle: 'italic'
              }}
            >
              If the problem persists, please contact support.
            </Typography>
          </Paper>
        </Container>
      );
    }
    return this.props.children;
  }
}