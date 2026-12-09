import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const PlaceholderPage: React.FC<{
  title: string;
  description: string;
  nextRoute?: string;
}> = ({ title, description, nextRoute }) => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ paddingY: 6 }}>
      <Paper sx={{ padding: 4, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
          {title}
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ marginBottom: 4 }}>
          {description}
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button variant="contained" onClick={() => navigate('/')}>
            Back to Home
          </Button>
          {nextRoute && (
            <Button variant="outlined" onClick={() => navigate(nextRoute)}>
              Continue
            </Button>
          )}
        </Stack>
      </Paper>
    </Container>
  );
};

export const JobRecommendationsPage: React.FC = () => (
  <PlaceholderPage
    title="Job Recommendations"
    description="Personalized job recommendations based on your skills and experience. This module will be implemented to show AI-curated roles matching your profile."
    nextRoute="/roadmap"
  />
);

export const RoadmapPage: React.FC = () => (
  <PlaceholderPage
    title="Learning Roadmap"
    description="A personalized learning path to develop the skills needed for your target role. This module will provide weekly learning plans and track your progress."
    nextRoute="/chatbot"
  />
);

export const ChatbotPage: React.FC = () => (
  <PlaceholderPage
    title="AI Career Advisor Chatbot"
    description="Chat with an intelligent AI assistant to answer your career questions. Ask about skill gaps, career transitions, or interview preparation."
    nextRoute="/interview"
  />
);

export const InterviewPage: React.FC = () => (
  <PlaceholderPage
    title="Interview Preparation"
    description="Practice technical and behavioral interview questions with AI feedback. Get tips and sample answers for your target role."
  />
);
