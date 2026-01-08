import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Button,
  CircularProgress,
  Alert,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Visibility, Refresh, Search } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUsers, setSearchQuery, setCurrentPage } from '../store/usersSlice';
import UserDetailsModal from '../components/UserDetailsModal';
import type { User } from '../types';
import Layout from '../components/Layout';

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { filteredUsers, loading, error, searchQuery, currentPage, pageSize } = useAppSelector(
    (state) => state.users
  );

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    // Fetch users on component mount
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(event.target.value));
  };

  const handlePageChange = (_event: unknown, newPage: number) => {
    dispatch(setCurrentPage(newPage + 1)); // MUI uses 0-based index
  };

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedUser(null);
  };

  const handleRefresh = () => {
    dispatch(fetchUsers());
  };

  // Calculate pagination
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  return (
    <Layout>
      <Box>
        <Box className="flex justify-between items-center mb-6">
          <Typography variant="h4" component="h1" className="font-bold">
            Users Dashboard
          </Typography>
          <Button
            variant="contained"
            startIcon={<Refresh />}
            onClick={handleRefresh}
            disabled={loading}
          >
            Refresh Users
          </Button>
        </Box>

        {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )}

        <Card className="mb-4">
          <CardContent>
            <TextField
              fullWidth
              placeholder="Search users by name..."
              value={searchQuery}
              onChange={handleSearch}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </CardContent>
        </Card>

        {loading ? (
          <Box className="flex justify-center items-center py-12">
            <CircularProgress />
          </Box>
        ) : (
          <>
            <TableContainer component={Paper} className="shadow-md">
              <Table>
                <TableHead>
                  <TableRow className="bg-gray-100">
                    <TableCell className="font-bold">Full Name</TableCell>
                    <TableCell className="font-bold">Email</TableCell>
                    <TableCell className="font-bold">Location</TableCell>
                    <TableCell className="font-bold" align="center">
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} align="center">
                        <Typography variant="body1" className="py-8 text-gray-500">
                          No users found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedUsers.map((user, index) => (
                      <TableRow
                        key={`${user.email}-${index}`}
                        hover
                        className="hover:bg-gray-50"
                      >
                        <TableCell>
                          {user.name.title} {user.name.first} {user.name.last}
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          {user.location.city}, {user.location.country}
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            color="primary"
                            onClick={() => handleViewDetails(user)}
                            size="small"
                            title="View Details"
                          >
                            <Visibility />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              component="div"
              count={filteredUsers.length}
              page={currentPage - 1} // MUI uses 0-based index
              onPageChange={handlePageChange}
              rowsPerPage={pageSize}
              rowsPerPageOptions={[pageSize]}
              className="bg-white border-t"
            />
          </>
        )}

        <UserDetailsModal user={selectedUser} open={modalOpen} onClose={handleCloseModal} />
      </Box>
    </Layout>
  );
};

export default Dashboard;
