import React from 'react';
import { Box, AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#1a237e' }}>
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
          onClick={() => navigate('/')}
        >
          Career Advisor AI
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            color="inherit"
            onClick={() => navigate('/')}
          >
            Home
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate('/profile')}
          >
            Profile
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate('/dashboard')}
          >
            Dashboard
          </Button>
          <Button
            color="inherit"
            onClick={() => navigate('/chatbot')}
          >
            Chat
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1a237e',
        color: 'white',
        padding: '2rem',
        marginTop: 'auto',
        textAlign: 'center',
      }}
    >
      <Container>
        <Typography variant="body2">
          © 2026 Career Advisor AI. Built with principles of Responsible AI.
        </Typography>
        <Typography variant="caption" sx={{ display: 'block', marginTop: '0.5rem' }}>
          This application is for educational purposes. AI recommendations may not be 100% accurate.
          Please verify information with industry professionals.
        </Typography>
      </Container>
    </Box>
  );
};
