import React from 'react';
import { useForm } from 'react-hook-form';
import { Box, Button, Typography } from '@mui/material';
import { EmailTextField, PasswordTextField } from './AuthFields';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { AlertMessage } from '../common/AlertMessage';

export const LoginForm = () => {
  const [loading, setLoading] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data) => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Login form submitted:', data);
      setLoading(false);
      setShowSuccess(true);

      // Auto-dismiss success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1500);
  };

  return (
    <Box>
      {showSuccess && (
        <AlertMessage
          message="Login successful! Welcome back! 🎉"
          severity="success"
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <EmailTextField
          name="email"
          register={register}
          errors={errors}
          label="Email Address"
        />

        <PasswordTextField
          name="password"
          register={register}
          errors={errors}
          label="Password"
        />

        {loading && <LoadingSpinner />}

        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          size="large"
          disabled={loading}
          sx={{
            mt: 3,
            mb: 2,
            py: 1.5,
            fontSize: '1.1rem',
            fontWeight: 600,
            textTransform: 'none',
            borderRadius: 2,
            boxShadow: 3,
            '&:hover': {
              boxShadow: 6,
              transform: 'translateY(-1px)'
            },
            '&:active': {
              transform: 'translateY(0)'
            }
          }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </Button>

        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Forgot your password?
          </Typography>
        </Box>
      </form>
    </Box>
  );
};