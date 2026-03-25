import React from 'react';
import { TextField, Box, Typography } from '@mui/material';
import { validateEmail, validatePassword, validateName, validatePasswordMatch } from '../../utils/validators';

export const EmailTextField = ({ name, label = 'Email', register, errors }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {label}
      </Typography>
      <TextField
        fullWidth
        {...register(name, {
          required: 'Email is required',
          validate: validateEmail
        })}
        label={label}
        type="email"
        autoComplete={name}
        variant="outlined"
        error={errors?.[name] ? !!errors[name] : false}
        helperText={errors?.[name]?.message}
      />
    </Box>
  );
};

export const PasswordTextField = ({ name, label = 'Password', showRequirements = false, register, errors }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {label}
      </Typography>
      <TextField
        fullWidth
        {...register(name, {
          required: 'Password is required',
          ...(showRequirements && { validate: validatePassword })
        })}
        label={label}
        type="password"
        autoComplete={name}
        variant="outlined"
        error={errors?.[name] ? !!errors[name] : false}
        helperText={errors?.[name]?.message}
      />
      {showRequirements && (
        <Box sx={{ mt: 1 }}>
          <Typography variant="caption" color="text.secondary">
            Password must:
          </Typography>
          <Typography variant="caption" color={errors?.[name] ? 'error' : 'text.secondary'}>
            • Be at least 8 characters
          </Typography>
          <Typography variant="caption" color={errors?.[name] ? 'error' : 'text.secondary'}>
            • Contain an uppercase letter
          </Typography>
          <Typography variant="caption" color={errors?.[name] ? 'error' : 'text.secondary'}>
            • Contain a number
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export const NameTextField = ({ name, label = 'Name', register, errors }) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {label}
      </Typography>
      <TextField
        fullWidth
        {...register(name, {
          required: 'Name is required',
          validate: validateName
        })}
        label={label}
        autoComplete={name}
        variant="outlined"
        error={errors?.[name] ? !!errors[name] : false}
        helperText={errors?.[name]?.message}
      />
    </Box>
  );
};

export const PasswordConfirmTextField = ({ name, label = 'Confirm Password', register, getValues, errors }) => {

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {label}
      </Typography>
      <TextField
        fullWidth
        {...register(name, {
          required: 'Please confirm your password',
          validate: (value) => {
            const password = getValues('password');
            return validatePasswordMatch(password, value);
          }
        })}
        label={label}
        type="password"
        autoComplete={name}
        variant="outlined"
        error={errors?.[name] ? !!errors[name] : false}
        helperText={errors?.[name]?.message}
      />
    </Box>
  );
};

