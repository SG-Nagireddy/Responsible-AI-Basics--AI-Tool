import React, { useState } from 'react';
import {
  Container,
  Box,
  Paper,
  TextField,
  Button,
  Grid,
  Typography,
  Chip,
  Stack,
  InputAdornment,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Profile } from '@types';
import { profileService } from '@services/api/profile';
import { ErrorMessage, LoadingSpinner } from '@components/common/UI';
import { ResponsibleAIDisclaimer, PrivacyNotice } from '@components/common/Disclaimers';
import { validateEmail, validateExperience, validateSkills } from '@utils/helpers';

export const ProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<Profile>({
    fullName: '',
    email: '',
    education: '',
    yearsOfExperience: 0,
    currentJobRole: '',
    technicalSkills: [],
    softSkills: [],
    preferredJobRoles: [],
    preferredLocations: [],
    careerInterests: [],
  });

  const [skillInput, setSkillInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: name === 'yearsOfExperience' ? parseInt(value) || 0 : value,
    }));
  };

  const addSkill = (skillList: keyof Omit<Profile, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'expectedSalaryRange'>) => {
    if (skillInput.trim()) {
      setProfile(prev => ({
        ...prev,
        [skillList]: [...(prev[skillList] as string[]), skillInput.trim()],
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skillList: keyof Omit<Profile, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'expectedSalaryRange'>, index: number) => {
    setProfile(prev => ({
      ...prev,
      [skillList]: (prev[skillList] as string[]).filter((_, i) => i !== index),
    }));
  };

  const validateForm = (): boolean => {
    if (!profile.fullName.trim()) return false;
    if (!validateEmail(profile.email)) return false;
    if (!validateExperience(profile.yearsOfExperience)) return false;
    if (!validateSkills(profile.technicalSkills)) return false;
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!validateForm()) {
      setError('Please fill in all required fields correctly');
      return;
    }

    setLoading(true);
    try {
      const response = await profileService.createProfile(profile);
      if (response.success) {
        setSuccess(true);
        setProfile({
          fullName: '',
          email: '',
          education: '',
          yearsOfExperience: 0,
          currentJobRole: '',
          technicalSkills: [],
          softSkills: [],
          preferredJobRoles: [],
          preferredLocations: [],
          careerInterests: [],
        });
        // Redirect to dashboard
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 2000);
      } else {
        setError(response.error?.message || 'Failed to create profile');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !profile.fullName) {
    return <LoadingSpinner message="Loading profile..." />;
  }

  return (
    <Container maxWidth="md" sx={{ paddingY: 4 }}>
      <Paper sx={{ padding: 4 }}>
        <Typography variant="h4" sx={{ marginBottom: 2, fontWeight: 'bold' }}>
          Create Your Career Profile
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ marginBottom: 3 }}>
          Tell us about your professional background to get personalized career recommendations.
        </Typography>

        <PrivacyNotice />

        {error && <ErrorMessage error={error} />}
        {success && (
          <Box sx={{ backgroundColor: '#e8f5e9', padding: 2, borderRadius: 1, marginBottom: 2 }}>
            <Typography sx={{ color: '#2e7d32' }}>
              ✓ Profile created successfully! Redirecting to dashboard...
            </Typography>
          </Box>
        )}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Basic Information */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
                Basic Information
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Name *"
                name="fullName"
                value={profile.fullName}
                onChange={handleInputChange}
                required
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email *"
                name="email"
                type="email"
                value={profile.email}
                onChange={handleInputChange}
                required
                error={!validateEmail(profile.email) && profile.email !== ''}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Years of Experience *"
                name="yearsOfExperience"
                type="number"
                value={profile.yearsOfExperience}
                onChange={handleInputChange}
                inputProps={{ min: 0, max: 80 }}
                required
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Education"
                name="education"
                value={profile.education}
                onChange={handleInputChange}
                placeholder="e.g., Bachelor's in Computer Science"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Current Job Role"
                name="currentJobRole"
                value={profile.currentJobRole}
                onChange={handleInputChange}
              />
            </Grid>

            {/* Skills */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
                Skills
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ marginBottom: 2 }}>
                <Typography variant="subtitle2" sx={{ marginBottom: 1 }}>
                  Technical Skills *
                </Typography>
                <Stack direction="row" spacing={1} sx={{ marginBottom: 2 }}>
                  <TextField
                    size="small"
                    label="Add a technical skill"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addSkill('technicalSkills'))}
                    placeholder="e.g., React, Node.js"
                  />
                  <Button
                    variant="outlined"
                    onClick={() => addSkill('technicalSkills')}
                    startIcon={<AddIcon />}
                  >
                    Add
                  </Button>
                </Stack>
                <Box>
                  {profile.technicalSkills.map((skill, index) => (
                    <Chip
                      key={index}
                      label={skill}
                      onDelete={() => removeSkill('technicalSkills', index)}
                      sx={{ marginRight: 1, marginBottom: 1 }}
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ marginBottom: 2 }}>
                <Typography variant="subtitle2" sx={{ marginBottom: 1 }}>
                  Soft Skills
                </Typography>
                <Stack direction="row" spacing={1} sx={{ marginBottom: 2 }}>
                  <TextField
                    size="small"
                    label="Add a soft skill"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addSkill('softSkills'))}
                    placeholder="e.g., Leadership, Communication"
                  />
                  <Button
                    variant="outlined"
                    onClick={() => addSkill('softSkills')}
                    startIcon={<AddIcon />}
                  >
                    Add
                  </Button>
                </Stack>
                <Box>
                  {profile.softSkills.map((skill, index) => (
                    <Chip
                      key={index}
                      label={skill}
                      onDelete={() => removeSkill('softSkills', index)}
                      sx={{ marginRight: 1, marginBottom: 1 }}
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            {/* Career Preferences */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
                Career Preferences
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ marginBottom: 2 }}>
                <Typography variant="subtitle2" sx={{ marginBottom: 1 }}>
                  Preferred Job Roles
                </Typography>
                <Stack direction="row" spacing={1} sx={{ marginBottom: 2 }}>
                  <TextField
                    size="small"
                    label="Add a preferred role"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addSkill('preferredJobRoles'))}
                    placeholder="e.g., Senior Engineer, Tech Lead"
                  />
                  <Button
                    variant="outlined"
                    onClick={() => addSkill('preferredJobRoles')}
                    startIcon={<AddIcon />}
                  >
                    Add
                  </Button>
                </Stack>
                <Box>
                  {profile.preferredJobRoles.map((role, index) => (
                    <Chip
                      key={index}
                      label={role}
                      onDelete={() => removeSkill('preferredJobRoles', index)}
                      sx={{ marginRight: 1, marginBottom: 1 }}
                      color="success"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ marginBottom: 2 }}>
                <Typography variant="subtitle2" sx={{ marginBottom: 1 }}>
                  Preferred Locations
                </Typography>
                <Stack direction="row" spacing={1} sx={{ marginBottom: 2 }}>
                  <TextField
                    size="small"
                    label="Add a location"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addSkill('preferredLocations'))}
                    placeholder="e.g., Remote, San Francisco"
                  />
                  <Button
                    variant="outlined"
                    onClick={() => addSkill('preferredLocations')}
                    startIcon={<AddIcon />}
                  >
                    Add
                  </Button>
                </Stack>
                <Box>
                  {profile.preferredLocations.map((location, index) => (
                    <Chip
                      key={index}
                      label={location}
                      onDelete={() => removeSkill('preferredLocations', index)}
                      sx={{ marginRight: 1, marginBottom: 1 }}
                      color="info"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Box>
                <Typography variant="subtitle2" sx={{ marginBottom: 1 }}>
                  Career Interests
                </Typography>
                <Stack direction="row" spacing={1} sx={{ marginBottom: 2 }}>
                  <TextField
                    size="small"
                    label="Add an interest"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addSkill('careerInterests'))}
                    placeholder="e.g., AI/ML, Cloud Computing"
                  />
                  <Button
                    variant="outlined"
                    onClick={() => addSkill('careerInterests')}
                    startIcon={<AddIcon />}
                  >
                    Add
                  </Button>
                </Stack>
                <Box>
                  {profile.careerInterests.map((interest, index) => (
                    <Chip
                      key={index}
                      label={interest}
                      onDelete={() => removeSkill('careerInterests', index)}
                      sx={{ marginRight: 1, marginBottom: 1 }}
                      color="warning"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12} sx={{ marginTop: 2 }}>
              <Stack direction="row" spacing={2}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{ flex: 1 }}
                  disabled={loading}
                >
                  {loading ? 'Creating Profile...' : 'Create Profile'}
                </Button>
              </Stack>
            </Grid>

            {/* Disclaimer */}
            <Grid item xs={12}>
              <ResponsibleAIDisclaimer
                message="Your profile will be used to generate personalized career recommendations using AI. 
                All data is kept confidential and used only for your career guidance."
              />
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};
