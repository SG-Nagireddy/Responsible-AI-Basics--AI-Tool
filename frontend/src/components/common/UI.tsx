import React from 'react';
import { CircularProgress, Box, Alert, Button } from '@mui/material';

interface LoadingSpinnerProps {
  size?: number;
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 40, message }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '200px',
      gap: 2,
    }}
  >
    <CircularProgress size={size} />
    {message && <p>{message}</p>}
  </Box>
);

interface ErrorMessageProps {
  error: string | null;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ error, onRetry }) => {
  if (!error) return null;

  return (
    <Alert
      severity="error"
      onClose={onRetry ? undefined : undefined}
      sx={{ marginBottom: 2 }}
    >
      <Box>
        <strong>Error:</strong> {error}
        {onRetry && (
          <Button
            size="small"
            onClick={onRetry}
            sx={{ marginLeft: 2 }}
            variant="outlined"
          >
            Retry
          </Button>
        )}
      </Box>
    </Alert>
  );
};

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ padding: 2 }}>
          <Alert severity="error">
            <strong>Something went wrong!</strong>
            <p>{this.state.error?.message}</p>
            <Button
              onClick={() => this.setState({ hasError: false, error: null })}
              variant="outlined"
              size="small"
            >
              Try Again
            </Button>
          </Alert>
        </Box>
      );
    }

    return this.props.children;
  }
}
