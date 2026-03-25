import React from 'react';
import { useForm } from 'react-hook-form';
import { Box, Button, Typography, Link } from '@mui/material';
import {
  EmailTextField,
  PasswordTextField,
  NameTextField,
  PasswordConfirmTextField
} from './AuthFields';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { AlertMessage } from '../common/AlertMessage';

export const RegisterForm = () => {
  const [loading, setLoading] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = (data) => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Register form submitted:', data);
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
          message="Registration successful! 🎉 Welcome to our platform!"
          severity="success"
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <NameTextField
          name="name"
          register={register}
          errors={errors}
          label="Full Name"
        />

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
          showRequirements={true}
        />

        <PasswordConfirmTextField
          name="confirmPassword"
          register={register}
          errors={errors}
          getValues={getValues}
          label="Confirm Password"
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
          {loading ? 'Creating Account...' : 'Create Account'}
        </Button>

        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            By creating an account, you agree to our{' '}
            <Link href="#" sx={{ fontWeight: 600, color: '#f5576c' }}>
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" sx={{ fontWeight: 600, color: '#f5576c' }}>
              Privacy Policy
            </Link>
          </Typography>
        </Box>
      </form>
    </Box>
  );
};