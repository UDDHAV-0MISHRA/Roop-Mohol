import React from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Button } from '../Button/Button';

export const BackButton = ({ fallbackTo = '/', label = 'Back', sx }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    const hasHistory =
      typeof window !== 'undefined' &&
      ((window.history.state && window.history.state.idx > 0) || window.history.length > 1);

    if (hasHistory) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  return (
    <Button
      variant="outlined"
      size="small"
      onClick={handleBack}
      startIcon={<ArrowBackIcon sx={{ fontSize: 16 }} />}
      tooltip="Go back to previous page"
      sx={{
        height: 36,
        minHeight: 36,
        borderColor: '#EAE3DD',
        color: '#4A4440',
        backgroundColor: '#FFFFFF',
        fontWeight: 600,
        px: 2,
        '&:hover': {
          borderColor: '#B86B60',
          color: '#B86B60',
          backgroundColor: '#FDF7F5',
        },
        ...sx,
      }}
    >
      {label}
    </Button>
  );
};
