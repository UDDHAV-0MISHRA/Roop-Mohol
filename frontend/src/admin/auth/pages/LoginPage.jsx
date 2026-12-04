import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  TextField,
  Button as MuiButton,
  CircularProgress,
  alpha,
  useTheme,
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { axiosInstance } from '../../../services/api/axiosInstance';
import { authStorage } from '../../../services/storage/authStorage';
import { BrandLogo } from '../../../components/common/BrandLogo/BrandLogo';
import { ThemeSwitcher } from '../../../components/common/ThemeSwitcher/ThemeSwitcher';
import { Modal } from '../../../components/common/Modal/Modal';
import { Button } from '../../../components/common/Button/Button';
import loginCornerLeft from '../../../assets/login-corner-left.png';
import loginCornerRight from '../../../assets/login-corner-right.png';

const loginSchema = z.object({
  username: z.string().min(1, 'Email, phone, or username is required'),
  password: z.string().min(1, 'Password is required'),
});

const GoogleIcon = () => (
  <Box component="svg" viewBox="0 0 24 24" sx={{ width: 18, height: 18, flexShrink: 0 }}>
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </Box>
);

const FacebookIcon = () => (
  <Box component="svg" viewBox="0 0 24 24" sx={{ width: 19, height: 19, flexShrink: 0 }}>
    <circle cx="12" cy="12" r="12" fill="#1877F2" />
    <path
      fill="#FFFFFF"
      d="M15.12 15.32l.53-3.46h-3.32V9.62c0-.95.46-1.87 1.95-1.87h1.51V4.8s-1.37-.23-2.68-.23c-2.73 0-4.52 1.66-4.52 4.66v2.63H5.56v3.46h3.03V23.7a12.1 12.1 0 003.74 0v-8.38h2.79z"
    />
  </Box>
);

const pillInputSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '20px',
    height: 36,
    minHeight: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.86)',
    backdropFilter: 'blur(6px)',
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: '0.84rem',
    color: '#2B2625',
    transition: 'all 0.2s ease',
    '& fieldset': {
      borderColor: '#DFD7D2',
      borderRadius: '20px',
    },
    '&:hover fieldset': {
      borderColor: '#C58A7E',
    },
    '&.Mui-focused': {
      backgroundColor: '#FFFFFF',
      boxShadow: '0 0 0 3px rgba(184, 107, 96, 0.12)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#B86B60',
      borderWidth: '1.5px',
    },
  },
  '& .MuiOutlinedInput-input': {
    py: 0,
    height: '100%',
    pr: 1.5,
    fontSize: '0.84rem',
    color: '#2B2625',
    '&::placeholder': {
      color: '#8D837D',
      opacity: 1,
    },
  },
  '& .MuiFormHelperText-root': {
    mx: 2,
    mt: 0.5,
    fontSize: '0.75rem',
  },
};

export const LoginPage = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const primaryColor = theme.palette.primary.main;
  const primaryDark = theme.palette.primary.dark;

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [infoMessage, setInfoMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [signUpModalOpen, setSignUpModalOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const rawFrom = location.state?.from?.pathname;
  const destination =
    rawFrom && rawFrom !== '/admin/login' && rawFrom !== '/login' && rawFrom !== '/admin'
      ? rawFrom
      : '/admin/dashboard';

  useEffect(() => {
    if (authStorage.isAuthenticated()) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    setErrorMessage(null);
    setInfoMessage(null);
    try {
      const response = await axiosInstance.post('/auth/login', data);
      const { token, username, email, fullName, role } = response.data.data;
      authStorage.setToken(token);
      authStorage.setUser({ username, email, fullName, role });
      navigate(destination, { replace: true });
    } catch (err) {
      setErrorMessage(err.message || 'Invalid username or password');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialNotice = (provider) => {
    setErrorMessage(null);
    setInfoMessage(
      `${provider} sign-in will be available soon. Please use your Roopmohal email or username and password to continue.`
    );
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        background: isDark
          ? `radial-gradient(circle at 20% 20%, #1B1818 0%, ${theme.palette.background.default} 65%)`
          : `radial-gradient(circle at 20% 20%, ${theme.palette.background.default} 0%, ${theme.palette.subtle || '#F3E5DE'} 60%, ${alpha(primaryColor, 0.14)} 100%)`,
        p: { xs: 0, sm: 3 },
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      {/* Subtle Desktop Ambient Glow */}
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: 'none', sm: 'block' },
          position: 'absolute',
          top: '-12%',
          right: '-8%',
          width: 440,
          height: 440,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(213, 155, 142, 0.22) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Back to Store Navigation Pill & Theme Switcher */}
      <Box
        sx={{
          position: { xs: 'absolute', sm: 'fixed' },
          top: { xs: 14, sm: 20 },
          left: { xs: 14, sm: 24 },
          right: { xs: 14, sm: 24 },
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
          pointerEvents: 'none',
          '& > *': { pointerEvents: 'auto' },
        }}
      >
        <MuiButton
          component={Link}
          to="/"
          size="small"
          startIcon={<ArrowBackIcon sx={{ fontSize: 16 }} />}
          sx={{
            borderRadius: '20px',
            height: 36,
            px: 2,
            fontSize: '0.8rem',
            fontWeight: 600,
            color: theme.palette.text.primary,
            backgroundColor: alpha(theme.palette.background.paper, 0.84),
            backdropFilter: 'blur(8px)',
            border: `1px solid ${theme.palette.divider}`,
            textTransform: 'none',
            '&:hover': {
              backgroundColor: theme.palette.background.paper,
              color: primaryColor,
              borderColor: primaryColor,
            },
          }}
        >
          Back to Store
        </MuiButton>

        <ThemeSwitcher />
      </Box>

      {/* Main Login Card matching the Login Page Screenshot */}
      <Paper
        elevation={0}
        sx={{
          position: 'relative',
          width: '100%',
          maxWidth: { xs: '100%', sm: 420 },
          minHeight: { xs: '100vh', sm: 'auto' },
          borderRadius: { xs: 0, sm: '28px' },
          backgroundColor: isDark ? theme.palette.background.paper : '#FBF6F1',
          border: { xs: 'none', sm: `1px solid ${theme.palette.divider}` },
          boxShadow: {
            xs: 'none',
            sm: isDark
              ? '0 24px 64px rgba(0, 0, 0, 0.55)'
              : `0 24px 64px rgba(66, 43, 37, 0.14), 0 4px 16px ${alpha(primaryColor, 0.12)}`,
          },
          px: { xs: 2.5, sm: 4.5 },
          pt: { xs: 9, sm: 5 },
          pb: { xs: 7, sm: 6.5 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Cosmetic Flat-Lay Bottom Corners matching screenshot */}
        <Box
          component="img"
          src={loginCornerLeft}
          alt=""
          aria-hidden="true"
          sx={{
            position: 'absolute',
            bottom: -6,
            left: -8,
            width: { xs: 120, sm: 175 },
            height: 'auto',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 0,
            opacity: 0.94,
          }}
        />
        <Box
          component="img"
          src={loginCornerRight}
          alt=""
          aria-hidden="true"
          sx={{
            position: 'absolute',
            bottom: -6,
            right: -6,
            width: { xs: 120, sm: 175 },
            height: 'auto',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 0,
            opacity: 0.94,
          }}
        />

        {/* Soft Scrim to keep inputs/buttons ultra-legible over cosmetic edges */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            background: isDark
              ? `linear-gradient(to bottom, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.background.paper, 0.96)} 64%, ${alpha(theme.palette.background.paper, 0.76)} 100%)`
              : 'linear-gradient(to bottom, #FBF6F1 0%, rgba(251,246,241,0.96) 62%, rgba(251,246,241,0.68) 84%, rgba(251,246,241,0.22) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Card Content */}
        <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          {/* Exact Roopmohal R Emblem */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <BrandLogo variant="mark" markHeight={84} />
          </Box>

          {/* Heading & Tagline */}
          <Typography
            component="h1"
            sx={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: { xs: '1.45rem', sm: '1.6rem' },
              color: theme.palette.text.primary,
              letterSpacing: '-0.01em',
              lineHeight: 1.25,
              mb: 0.5,
            }}
          >
            Welcome to Roopmohal
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: theme.palette.text.secondary,
              fontSize: '0.92rem',
              fontWeight: 400,
              mb: 3,
            }}
          >
            Your beauty journey begins here.
          </Typography>

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 3, textAlign: 'left', fontSize: '0.84rem' }}>
              {errorMessage}
            </Alert>
          )}

          {infoMessage && (
            <Alert severity="info" sx={{ mb: 2, borderRadius: 3, textAlign: 'left', fontSize: '0.84rem' }}>
              {infoMessage}
            </Alert>
          )}

          {/* Login Form */}
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}
          >
            <TextField
              id="username"
              fullWidth
              placeholder="Email address or Phone"
              autoComplete="username"
              {...register('username')}
              error={!!errors.username}
              helperText={errors.username?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ pl: 0.75 }}>
                    <PersonOutlineIcon sx={{ color: '#8A817C', fontSize: 21 }} />
                  </InputAdornment>
                ),
              }}
              sx={pillInputSx}
            />

            <TextField
              id="password"
              fullWidth
              placeholder="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ pl: 0.75 }}>
                    <LockOutlinedIcon sx={{ color: '#8A817C', fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end" sx={{ pr: 0.5 }}>
                    <IconButton
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      onMouseDown={(e) => e.preventDefault()}
                      edge="end"
                      size="small"
                      sx={{
                        color: '#8A817C',
                        '&:hover': { color: '#B86B60' },
                      }}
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
              sx={pillInputSx}
            />

            <MuiButton
              type="submit"
              fullWidth
              disabled={submitting}
              sx={{
                mt: 0.75,
                height: 36,
                minHeight: 36,
                borderRadius: '20px',
                background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryDark} 100%)`,
                color: theme.palette.primary.contrastText,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '0.88rem',
                letterSpacing: '0.02em',
                textTransform: 'none',
                boxShadow: `0 8px 20px ${alpha(primaryColor, 0.3)}`,
                transition: 'all 0.25s ease',
                '&:hover': {
                  background: `linear-gradient(135deg, ${primaryDark} 0%, ${primaryColor} 100%)`,
                  transform: 'translateY(-1px)',
                  boxShadow: `0 10px 24px ${alpha(primaryColor, 0.38)}`,
                },
                '&.Mui-disabled': {
                  opacity: 0.65,
                  color: theme.palette.primary.contrastText,
                },
              }}
            >
              {submitting ? <CircularProgress size={22} color="inherit" /> : 'Log In'}
            </MuiButton>
          </Box>

          {/* Forgot Password Link (Right Aligned) */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1.5 }}>
            <Box
              component="button"
              type="button"
              onClick={() => setForgotModalOpen(true)}
              sx={{
                background: 'none',
                border: 'none',
                p: 0,
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.82rem',
                fontWeight: 500,
                color: theme.palette.text.primary,
                '&:hover': {
                  color: primaryColor,
                  textDecoration: 'underline',
                },
              }}
            >
              Forgot Password?
            </Box>
          </Box>

          {/* Sign Up Prompt */}
          <Typography
            variant="body2"
            sx={{
              mt: 2.25,
              fontSize: '0.86rem',
              color: theme.palette.text.secondary,
            }}
          >
            Don&apos;t have an account?{' '}
            <Box
              component="button"
              type="button"
              onClick={() => setSignUpModalOpen(true)}
              sx={{
                background: 'none',
                border: 'none',
                p: 0,
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.86rem',
                fontWeight: 600,
                color: primaryColor,
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Sign Up
            </Box>
          </Typography>

          {/* Sign in with Divider */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, my: 2.5 }}>
            <Divider sx={{ flex: 1, borderColor: 'rgba(180, 165, 158, 0.45)' }} />
            <Typography
              variant="caption"
              sx={{
                color: '#5A514C',
                fontSize: '0.82rem',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              Sign in with
            </Typography>
            <Divider sx={{ flex: 1, borderColor: 'rgba(180, 165, 158, 0.45)' }} />
          </Box>

          {/* Google & Facebook Pill Buttons */}
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
            <MuiButton
              type="button"
              onClick={() => handleSocialNotice('Google')}
              variant="outlined"
              startIcon={<GoogleIcon />}
              sx={{
                height: 36,
                minHeight: 36,
                borderRadius: '20px',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                borderColor: '#DED6D0',
                color: '#252120',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '0.82rem',
                textTransform: 'none',
                boxShadow: '0 2px 8px rgba(40, 28, 24, 0.05)',
                '&:hover': {
                  backgroundColor: '#FFFFFF',
                  borderColor: '#C58A7E',
                  boxShadow: '0 4px 12px rgba(40, 28, 24, 0.08)',
                },
              }}
            >
              Google
            </MuiButton>

            <MuiButton
              type="button"
              onClick={() => handleSocialNotice('Facebook')}
              variant="outlined"
              startIcon={<FacebookIcon />}
              sx={{
                height: 36,
                minHeight: 36,
                borderRadius: '20px',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                borderColor: '#DED6D0',
                color: '#252120',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '0.82rem',
                textTransform: 'none',
                boxShadow: '0 2px 8px rgba(40, 28, 24, 0.05)',
                '&:hover': {
                  backgroundColor: '#FFFFFF',
                  borderColor: '#C58A7E',
                  boxShadow: '0 4px 12px rgba(40, 28, 24, 0.08)',
                },
              }}
            >
              Facebook
            </MuiButton>
          </Box>
        </Box>
      </Paper>

      {/* Forgot Password Modal */}
      <Modal
        open={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        title="Password Assistance"
      >
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
          Roopmohal Administration accounts are managed securely by your store administrator.
        </Typography>
        <Box
          sx={{
            p: 2,
            borderRadius: 2.5,
            backgroundColor: theme.palette.subtle || theme.palette.background.default,
            border: `1px solid ${theme.palette.divider}`,
            mb: 2.5,
          }}
        >
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5 }}>
            Default Admin Credentials:
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
            Username / Email: <code>admin</code> or <code>admin@roopmohol.com</code>
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
            Password: <code>Admin@Password123</code>
          </Typography>
        </Box>
        <Button variant="contained" fullWidth onClick={() => setForgotModalOpen(false)}>
          Got It
        </Button>
      </Modal>

      {/* Sign Up / Access Request Modal */}
      <Modal
        open={signUpModalOpen}
        onClose={() => setSignUpModalOpen(false)}
        title="Join Roopmohal"
      >
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.7 }}>
          Customer self-registration is launching soon! Meanwhile, you can explore all Roopmohal beauty collections without an account or reach our beauty concierge directly.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            component={Link}
            to="/products"
            variant="contained"
            fullWidth
            onClick={() => setSignUpModalOpen(false)}
          >
            Explore Catalog
          </Button>
          <Button
            component={Link}
            to="/contact"
            variant="outlined"
            fullWidth
            onClick={() => setSignUpModalOpen(false)}
          >
            Contact Us
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};
