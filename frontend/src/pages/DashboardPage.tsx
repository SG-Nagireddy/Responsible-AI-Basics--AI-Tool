import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Button,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { careerService } from '@services/api/career';
import { ErrorMessage, LoadingSpinner } from '@components/common/UI';
import { ResponsibleAIDisclaimer } from '@components/common/Disclaimers';
import { CareerAnalysis } from '@types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<CareerAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAnalysis = async () => {
      try {
        setLoading(true);
        // Get userId from localStorage or URL
        const userId = localStorage.getItem('userId') || 'test-user';
        const response = await careerService.analyzeProfile(userId);
        if (response.success && response.data) {
          setAnalysis(response.data);
        } else {
          setError(response.error?.message || 'Failed to load analysis');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadAnalysis();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading your career analysis..." />;
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ paddingY: 4 }}>
        <ErrorMessage error={error} onRetry={() => window.location.reload()} />
      </Container>
    );
  }

  if (!analysis) {
    return (
      <Container maxWidth="lg" sx={{ paddingY: 4 }}>
        <Paper sx={{ padding: 4, textAlign: 'center' }}>
          <Typography variant="h6">
            No analysis found. Please create your profile first.
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/profile')}
            sx={{ marginTop: 2 }}
          >
            Create Profile
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ paddingY: 4 }}>
      <Grid container spacing={3}>
        {/* Header */}
        <Grid item xs={12}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
            Your Career Dashboard
          </Typography>
          <Typography variant="body2" color="textSecondary">
            AI-powered insights based on your professional profile
          </Typography>
        </Grid>

        {/* Disclaimer */}
        <Grid item xs={12}>
          <ResponsibleAIDisclaimer
            message={analysis.disclaimer}
          />
        </Grid>

        {/* Profile Summary */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
                Career Profile Summary
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                {analysis.profileSummary}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Skill Assessment */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
                Skill Assessment
              </Typography>
              <Box sx={{ marginBottom: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1 }}>
                  <Typography variant="subtitle2">
                    Level: {analysis.currentSkillAssessment.level}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    {analysis.currentSkillAssessment.score}/10
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={analysis.currentSkillAssessment.score * 10}
                />
              </Box>
              <Typography variant="body2" color="textSecondary">
                {analysis.currentSkillAssessment.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Career Paths */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
                Suitable Career Paths
              </Typography>
              <Box component="ul" sx={{ paddingLeft: 2 }}>
                {analysis.suitableCareerPaths.map((path, index) => (
                  <li key={index}>
                    <Typography variant="body2">{path}</Typography>
                  </li>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Strengths */}
        <Grid item xs={12} md={6}>
          <Card sx={{ backgroundColor: '#e8f5e9' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2, color: '#2e7d32' }}>
                ✓ Your Strengths
              </Typography>
              <Box component="ul" sx={{ paddingLeft: 2 }}>
                {analysis.strengths.map((strength, index) => (
                  <li key={index}>
                    <Typography variant="body2">{strength}</Typography>
                  </li>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Areas for Improvement */}
        <Grid item xs={12} md={6}>
          <Card sx={{ backgroundColor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2, color: '#f57c00' }}>
                📈 Areas for Improvement
              </Typography>
              <Box component="ul" sx={{ paddingLeft: 2 }}>
                {analysis.areasForImprovement.map((area, index) => (
                  <li key={index}>
                    <Typography variant="body2">{area}</Typography>
                  </li>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Suggested Job Titles */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
                Suggested Job Titles
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                {analysis.suggestedJobTitles.map((title, index) => (
                  <Box
                    key={index}
                    sx={{
                      backgroundColor: '#e3f2fd',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      fontSize: '0.9rem',
                    }}
                  >
                    {title}
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Action Buttons */}
        <Grid item xs={12}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              onClick={() => navigate('/jobs')}
              sx={{ flex: 1 }}
            >
              View Job Recommendations
            </Button>
            <Button
              variant="contained"
              onClick={() => navigate('/roadmap')}
              sx={{ flex: 1 }}
            >
              View Learning Roadmap
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/chatbot')}
              sx={{ flex: 1 }}
            >
              Chat with AI
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
};
