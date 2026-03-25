import React, { useState } from 'react';
import { Alert, IconButton, Collapse } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

export const AlertMessage = ({ message, severity = 'success', onClose, open: controlledOpen }) => {
  const [internalOpen, setInternalOpen] = useState(true);

  const [open, setOpen] = controlledOpen !== undefined ? [controlledOpen, () => setInternalOpen(false)] : [internalOpen, setInternalOpen];

  const handleClose = () => {
    setOpen(false);
    if (onClose) onClose();
  };

  return (
    <Collapse in={open[0]} sx={{ transition: 'all 0.3s ease' }}>
      <Alert
        severity={severity}
        action={
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={handleClose}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
        sx={{
          mb: 2,
          borderRadius: 2,
          py: 1.5,
          boxShadow: 3,
          fontWeight: 600,
          '& .MuiAlert-action': {
            mr: -1,
            mt: -1.5
          }
        }}
      >
        {message}
      </Alert>
    </Collapse>
  );
};