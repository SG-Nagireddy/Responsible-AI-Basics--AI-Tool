import React from 'react';
import { Alert, Box, Typography } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

interface ResponsibleAIDisclaimerProps {
  message?: string;
  severity?: 'info' | 'warning';
}

export const ResponsibleAIDisclaimer: React.FC<ResponsibleAIDisclaimerProps> = ({
  message = 'This content is AI-generated and may not be 100% accurate. Please verify information with industry professionals before making important decisions.',
  severity = 'info',
}) => {
  return (
    <Alert
      severity={severity}
      icon={<InfoIcon />}
      sx={{
        marginY: 2,
        backgroundColor: severity === 'info' ? '#e3f2fd' : '#fff3e0',
        borderLeft: `4px solid ${severity === 'info' ? '#1976d2' : '#f57c00'}`,
      }}
    >
      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', marginBottom: 0.5 }}>
          ⚠️ AI-Generated Content
        </Typography>
        <Typography variant="body2">
          {message}
        </Typography>
      </Box>
    </Alert>
  );
};

export const PrivacyNotice: React.FC = () => (
  <Alert severity="info" sx={{ marginY: 2 }}>
    <Typography variant="body2">
      <strong>Privacy Notice:</strong> Your profile information is kept confidential and used only
      to provide personalized recommendations. Your data will not be shared with third parties without your consent.
    </Typography>
  </Alert>
);
