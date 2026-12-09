import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, CssBaseline } from '@mui/material';
import { Header, Footer } from '@components/common/Layout';
import { ErrorBoundary } from '@components/common/UI';
import { LandingPage } from '@pages/LandingPage';
import { ProfilePage } from '@pages/ProfilePage';
import { DashboardPage } from '@pages/DashboardPage';
import {
  JobRecommendationsPage,
  RoadmapPage,
  ChatbotPage,
  InterviewPage,
} from '@pages/index';

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Box sx={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/jobs" element={<JobRecommendationsPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/chatbot" element={<ChatbotPage />} />
              <Route path="/interview" element={<InterviewPage />} />
            </Routes>
          </Box>
          <Footer />
        </Box>
      </Router>
    </ErrorBoundary>
  );
};
