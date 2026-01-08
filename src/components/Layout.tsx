import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
} from '@mui/material';
import { Logout, Person, Dashboard as DashboardIcon } from '@mui/icons-material';
import { useAppDispatch } from '../store/hooks';
import { logout } from '../store/authSlice';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navigateTo = (path: string) => {
    navigate(path);
  };

  return (
    <Box className="min-h-screen bg-gray-50">
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            User Management Dashboard
          </Typography>

          <Button
            color="inherit"
            startIcon={<DashboardIcon />}
            onClick={() => navigateTo('/dashboard')}
            className={location.pathname === '/dashboard' ? 'bg-blue-700' : ''}
          >
            Dashboard
          </Button>

          <Button
            color="inherit"
            startIcon={<Person />}
            onClick={() => navigateTo('/profile')}
            className={location.pathname === '/profile' ? 'bg-blue-700' : ''}
            sx={{ ml: 1 }}
          >
            Profile
          </Button>

          <IconButton
            color="inherit"
            onClick={handleLogout}
            sx={{ ml: 2 }}
            title="Logout"
          >
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" className="py-8">
        {children}
      </Container>
    </Box>
  );
};

export default Layout;
