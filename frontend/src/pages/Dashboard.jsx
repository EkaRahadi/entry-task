import React from 'react';
import { Box, Typography, Button, Paper, Grid, Container } from '@mui/material';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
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
      <Container maxWidth="md">
        <Paper
          elevation={10}
          sx={{
            p: 5,
            borderRadius: 3,
            boxShadow: 5,
            textAlign: 'center'
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 3
            }}
          >
            Welcome to Dashboard
          </Typography>

          <Typography
            variant="body1"
            align="center"
            sx={{ mb: 5, color: 'text.secondary', fontSize: '1.1rem' }}
          >
            You have successfully logged in to your account. Welcome back!
          </Typography>

          <Grid container spacing={2} justifyContent="center">
            <Grid item>
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/login"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  fontSize: '1rem',
                  fontWeight: 600
                }}
              >
                Login
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/register"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  fontSize: '1rem',
                  fontWeight: 600
                }}
              >
                Register
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};