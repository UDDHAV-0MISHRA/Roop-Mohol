import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Alert,
  IconButton,
  InputAdornment,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../../../components/common/Input/Input';
import { Button } from '../../../components/common/Button/Button';
import { axiosInstance } from '../../../services/api/axiosInstance';
import { authStorage } from '../../../services/storage/authStorage';
import { ApiResponse } from '../../../types/api';

const loginSchema = z.object({
  username: z.string().min(1, 'Username or email is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const rawFrom = (location.state as any)?.from?.pathname;
  const destination = (rawFrom && rawFrom !== '/admin/login' && rawFrom !== '/admin') ? rawFrom : '/admin/dashboard';

  React.useEffect(() => {
    if (authStorage.isAuthenticated()) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormInputs) => {
    setSubmitting(true);
    setErrorMessage(null);
    try {
      const response = await axiosInstance.post<ApiResponse<any>>('/auth/login', data);
      const { token, username, email, fullName, role } = response.data.data;
      authStorage.setToken(token);
      authStorage.setUser({ username, email, fullName, role });
      navigate(destination, { replace: true });
    } catch (err: any) {
      setErrorMessage(err.message || 'Invalid username or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAF7F5',
        p: 2,
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 3,
            border: '1px solid #EAE3DD',
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
          }}
        >
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: '#FDF2F0',
              color: '#B86B60',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 28 }} />
          </Box>

          <Typography
            variant="h5"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              letterSpacing: '0.04em',
              mb: 0.5,
            }}
          >
            ROOPMOHOL
          </Typography>
          <Typography variant="caption" sx={{ color: '#B86B60', letterSpacing: '0.15em', fontWeight: 700, display: 'block', mb: 3 }}>
            ADMINISTRATION PORTAL
          </Typography>

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2, textAlign: 'left' }}>
              {errorMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Input
              id="admin-username"
              label="Admin Email or Username *"
              autoComplete="username"
              {...register('username')}
              error={!!errors.username}
              helperText={errors.username?.message}
            />

            <Input
              id="admin-password"
              label="Password *"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      onMouseDown={(e) => e.preventDefault()}
                      edge="end"
                      size="small"
                      sx={{ color: '#8C7E77' }}
                    >
                      {showPassword ? (
                        <VisibilityOffOutlinedIcon fontSize="small" />
                      ) : (
                        <VisibilityOutlinedIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              loading={submitting}
              sx={{ mt: 1, py: 1.25 }}
            >
              Sign In to Dashboard
            </Button>
          </Box>

          <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid #EAE3DD' }}>
            <Typography variant="caption" color="text.secondary" display="block">
              Default Seed: <strong>admin</strong> (or <strong>admin@roopmohol.com</strong>) / <strong>Admin@Password123</strong>
            </Typography>
            <Typography component={Link} to="/" variant="caption" sx={{ color: '#B86B60', display: 'inline-block', mt: 1 }}>
              &larr; Return to Customer Website
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};
