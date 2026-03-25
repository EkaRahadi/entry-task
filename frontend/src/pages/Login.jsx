import React from 'react';
import { Box, Typography, Paper, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';

export const Login = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 3
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 5,
          maxWidth: 420,
          width: '100%',
          borderRadius: 3,
          boxShadow: 5
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            Welcome Back
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Please sign in to continue to your account
          </Typography>
        </Box>

        <LoginForm />

        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Don&apos;t have an account?{' '}
            <Link
              component={RouterLink}
              to="/register"
              variant="body2"
              sx={{
                fontWeight: 600,
                color: '#667eea',
                '&:hover': {
                  color: '#764ba2',
                  textDecoration: 'none'
                }
              }}
            >
              Create an account
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};