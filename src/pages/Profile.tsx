import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Snackbar,
  Stack,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { updateProfile, clearUpdateSuccess } from '../store/profileSlice';
import Layout from '../components/Layout';
import type { UserProfile } from '../types';

const Profile: React.FC = () => {
  const dispatch = useAppDispatch();
  const { profile, loading, error, updateSuccess } = useAppSelector((state) => state.profile);

  const [formData, setFormData] = useState<UserProfile>(profile);
  const [errors, setErrors] = useState<Partial<Record<keyof UserProfile, string>>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  useEffect(() => {
    if (updateSuccess) {
      setShowSuccess(true);
      setTimeout(() => {
        dispatch(clearUpdateSuccess());
      }, 3000);
    }
  }, [updateSuccess, dispatch]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof UserProfile, string>> = {};
    let isValid = true;

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
      isValid = false;
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
      isValid = false;
    } else if (!/^[\d\s\+\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
      isValid = false;
    }

    // Job title validation
    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = 'Job title is required';
      isValid = false;
    }

    // Years of experience validation
    if (formData.yearsOfExperience < 0) {
      newErrors.yearsOfExperience = 'Years of experience cannot be negative';
      isValid = false;
    } else if (formData.yearsOfExperience > 70) {
      newErrors.yearsOfExperience = 'Please enter a valid number of years';
      isValid = false;
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
      isValid = false;
    }

    // Working hours validation
    if (!formData.workingHours.trim()) {
      newErrors.workingHours = 'Working hours is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (field: keyof UserProfile, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await dispatch(updateProfile(formData)).unwrap();
    } catch (err) {
      // Error handled by Redux
    }
  };

  const handleCloseSnackbar = () => {
    setShowSuccess(false);
  };

  return (
    <Layout>
      <Box>
        <Typography variant="h4" component="h1" className="font-bold mb-6">
          My Profile
        </Typography>

        {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )}

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    error={!!errors.name}
                    helperText={errors.name}
                    disabled={loading}
                    required
                  />

                  <TextField
                    fullWidth
                    label="Phone"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    error={!!errors.phone}
                    helperText={errors.phone}
                    disabled={loading}
                    required
                  />
                </Box>

                <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Job Title"
                    value={formData.jobTitle}
                    onChange={(e) => handleChange('jobTitle', e.target.value)}
                    error={!!errors.jobTitle}
                    helperText={errors.jobTitle}
                    disabled={loading}
                    required
                  />

                  <TextField
                    fullWidth
                    label="Years of Experience"
                    type="number"
                    value={formData.yearsOfExperience}
                    onChange={(e) =>
                      handleChange('yearsOfExperience', parseInt(e.target.value) || 0)
                    }
                    error={!!errors.yearsOfExperience}
                    helperText={errors.yearsOfExperience}
                    disabled={loading}
                    required
                    inputProps={{ min: 0, max: 70 }}
                  />
                </Box>

                <TextField
                  fullWidth
                  label="Address"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  error={!!errors.address}
                  helperText={errors.address}
                  disabled={loading}
                  required
                  multiline
                  rows={2}
                />

                <TextField
                  fullWidth
                  label="Working Hours"
                  value={formData.workingHours}
                  onChange={(e) => handleChange('workingHours', e.target.value)}
                  error={!!errors.workingHours}
                  helperText={errors.workingHours || 'e.g., 9:00 AM - 5:00 PM'}
                  disabled={loading}
                  required
                />

                <Box>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Profile'}
                  </Button>
                </Box>
              </Stack>
            </form>
          </CardContent>
        </Card>

        <Snackbar
          open={showSuccess}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
            Profile updated successfully!
          </Alert>
        </Snackbar>
      </Box>
    </Layout>
  );
};

export default Profile;
