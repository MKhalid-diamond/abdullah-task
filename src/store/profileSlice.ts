import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { UserProfile, ProfileState } from '../types';

// Mock update profile function
const mockUpdateProfile = async (profile: UserProfile): Promise<UserProfile> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Save to localStorage
  localStorage.setItem('userProfile', JSON.stringify(profile));

  return profile;
};

// Load initial profile from localStorage
const loadProfileFromStorage = (): UserProfile => {
  try {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      return JSON.parse(savedProfile);
    }
  } catch (error) {
    console.error('Error loading profile from storage:', error);
  }

  return {
    name: 'John Doe',
    phone: '+1 234 567 8900',
    jobTitle: 'Frontend Developer',
    yearsOfExperience: 5,
    address: '123 Main St, City, Country',
    workingHours: '9:00 AM - 5:00 PM',
  };
};

// Async thunk for updating profile
export const updateProfile = createAsyncThunk(
  'profile/updateProfile',
  async (profile: UserProfile) => {
    const response = await mockUpdateProfile(profile);
    return response;
  }
);

const initialState: ProfileState = {
  profile: loadProfileFromStorage(),
  loading: false,
  error: null,
  updateSuccess: false,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearUpdateSuccess: (state) => {
      state.updateSuccess = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.updateSuccess = false;
      })
      .addCase(updateProfile.fulfilled, (state, action: PayloadAction<UserProfile>) => {
        state.loading = false;
        state.profile = action.payload;
        state.updateSuccess = true;
        state.error = null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update profile';
        state.updateSuccess = false;
      });
  },
});

export const { clearUpdateSuccess, clearError } = profileSlice.actions;
export default profileSlice.reducer;
