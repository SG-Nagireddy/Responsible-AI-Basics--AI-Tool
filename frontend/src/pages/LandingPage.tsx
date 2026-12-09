import React from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SchoolIcon from '@mui/icons-material/School';
import ChatIcon from '@mui/icons-material/Chat';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { ResponsibleAIDisclaimer } from '@components/common/Disclaimers';

const features = [
  {
    icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
    title: 'Career Analysis',
    description: 'Get AI-powered insights into your career profile, strengths, and growth areas.',
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 40, color: '#388e3c' }} />,
    title: 'Learning Roadmap',
    description: 'Receive personalized learning paths to develop in-demand skills.',
  },
  {
    icon: <ChatIcon sx={{ fontSize: 40, color: '#d32f2f' }} />,
    title: 'AI Career Advisor',
    description: 'Chat with an intelligent assistant to answer your career questions.',
  },
  {
    icon: <AssignmentIcon sx={{ fontSize: 40, color: '#f57c00' }} />,
    title: 'Interview Prep',
    description: 'Practice technical and behavioral interview questions with AI feedback.',
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '4rem 0',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
            Career Advisor AI
          </Typography>
          <Typography variant="h5" sx={{ marginBottom: 3, opacity: 0.95 }}>
            Your intelligent guide to career growth and professional development
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/profile')}
              sx={{ backgroundColor: 'white', color: '#667eea', fontWeight: 'bold' }}
            >
              Create Your Profile
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/chatbot')}
              sx={{ borderColor: 'white', color: 'white' }}
            >
              Chat with AI
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Responsible AI Notice */}
      <Container maxWidth="md" sx={{ marginTop: 3 }}>
        <ResponsibleAIDisclaimer
          message="Career Advisor AI uses artificial intelligence to provide personalized recommendations. 
          While we strive for accuracy, these are AI-generated suggestions based on your profile. 
          Please verify recommendations with industry professionals and trust your own judgment for career decisions."
        />
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ marginY: 6, flexGrow: 1 }}>
        <Typography variant="h4" sx={{ textAlign: 'center', marginBottom: 4, fontWeight: 'bold' }}>
          Key Features
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: 2,
                  textAlign: 'center',
                  transition: 'transform 0.3s',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ marginBottom: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box sx={{ backgroundColor: '#f5f5f5', padding: '3rem 0', textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h5" sx={{ marginBottom: 2, fontWeight: 'bold' }}>
            Ready to advance your career?
          </Typography>
          <Typography variant="body1" sx={{ marginBottom: 3, color: 'textSecondary' }}>
            Start by creating your professional profile. It takes just a few minutes.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/profile')}
            sx={{
              backgroundColor: '#667eea',
              '&:hover': { backgroundColor: '#764ba2' },
            }}
          >
            Get Started Now
          </Button>
        </Container>
      </Box>
    </Box>
  );
};
