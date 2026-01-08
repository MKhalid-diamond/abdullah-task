import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar,
  Box,
  Typography,
  Divider,
  Stack,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  Public,
} from '@mui/icons-material';
import type { User } from '../types';

interface UserDetailsModalProps {
  user: User | null;
  open: boolean;
  onClose: () => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ user, open, onClose }) => {
  if (!user) return null;

  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
  const fullAddress = `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country} ${user.location.postcode}`;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h5" className="font-bold">
          User Details
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box className="flex flex-col items-center mb-4">
          <Avatar
            src={user.picture.large}
            alt={fullName}
            sx={{ width: 120, height: 120, mb: 2 }}
          />
          <Typography variant="h6" className="font-bold">
            {fullName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user.nat}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={2}>
          <Box className="flex items-center gap-2">
            <Email color="primary" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Email
              </Typography>
              <Typography variant="body2">{user.email}</Typography>
            </Box>
          </Box>

          <Box className="flex items-center gap-2">
            <Phone color="primary" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Phone Number
              </Typography>
              <Typography variant="body2">{user.phone}</Typography>
            </Box>
          </Box>

          <Box className="flex items-start gap-2">
            <LocationOn color="primary" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Full Address
              </Typography>
              <Typography variant="body2">{fullAddress}</Typography>
            </Box>
          </Box>

          <Box className="flex items-center gap-2">
            <Public color="primary" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Location
              </Typography>
              <Typography variant="body2">
                {user.location.city}, {user.location.country}
              </Typography>
            </Box>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserDetailsModal;
