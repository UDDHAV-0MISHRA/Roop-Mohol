import React from 'react';
import { Box, Container, Grid, Typography, Link as MuiLink, Divider, useTheme } from '@mui/material';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../../common/BrandLogo/BrandLogo';

export const Footer = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const accentColor = isDark ? theme.palette.primary.main : theme.palette.primary.light;

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: isDark ? '#0B0A0A' : '#1C1A1A',
        color: '#F4EEE9',
        pt: { xs: 5, md: 7 },
        pb: { xs: 11, md: 6 },
        mt: { xs: 5, md: 8 },
        borderTop: `1px solid ${isDark ? theme.palette.divider : '#2E2A2A'}`,
      }}
    >
      <Container maxWidth="xl">
        {/* Trust Badges Bar */}
        <Grid container spacing={{ xs: 2.5, md: 3 }} sx={{ mb: { xs: 4, md: 6 } }}>
          <Grid item xs={6} md={3}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                textAlign: { xs: 'center', sm: 'left' },
                gap: { xs: 1, sm: 1.5 },
              }}
            >
              <VerifiedUserOutlinedIcon sx={{ color: theme.palette.secondary.main, fontSize: { xs: 28, sm: 32 } }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#FFFFFF' }}>
                  100% Authentic
                </Typography>
                <Typography variant="caption" sx={{ color: '#A39C96' }}>
                  Direct from certified brands
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                textAlign: { xs: 'center', sm: 'left' },
                gap: { xs: 1, sm: 1.5 },
              }}
            >
              <LocalShippingOutlinedIcon sx={{ color: theme.palette.secondary.main, fontSize: { xs: 28, sm: 32 } }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#FFFFFF' }}>
                  Express Delivery
                </Typography>
                <Typography variant="caption" sx={{ color: '#A39C96' }}>
                  Safe temperature-controlled transit
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                textAlign: { xs: 'center', sm: 'left' },
                gap: { xs: 1, sm: 1.5 },
              }}
            >
              <SpaOutlinedIcon sx={{ color: theme.palette.secondary.main, fontSize: { xs: 28, sm: 32 } }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#FFFFFF' }}>
                  Clean Formulations
                </Typography>
                <Typography variant="caption" sx={{ color: '#A39C96' }}>
                  Dermatologically approved
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                textAlign: { xs: 'center', sm: 'left' },
                gap: { xs: 1, sm: 1.5 },
              }}
            >
              <SupportAgentOutlinedIcon sx={{ color: theme.palette.secondary.main, fontSize: { xs: 28, sm: 32 } }} />
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#FFFFFF' }}>
                  Beauty Concierge
                </Typography>
                <Typography variant="caption" sx={{ color: '#A39C96' }}>
                  Instant WhatsApp guidance
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: '#2E2A2A', mb: { xs: 4, md: 6 } }} />

        {/* Footer Navigation Columns */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 2 }}>
              <BrandLogo variant="horizontal" size="sm" dark />
            </Box>
            <Typography variant="body2" sx={{ color: '#A39C96', lineHeight: 1.7, maxWidth: 360, mb: 2 }}>
              Trendy Imitation Jewellery 💍, all types of Branded Cosmetics 💅, and all types of Gift Items 🎁 are available here.
            </Typography>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" sx={{ color: theme.palette.secondary.main, fontWeight: 600, mb: 2, letterSpacing: '0.06em' }}>
              COLLECTIONS
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} to="/collections" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Royal Bridal Glam
              </MuiLink>
              <MuiLink component={Link} to="/collections" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Everyday Clean Beauty
              </MuiLink>
              <MuiLink component={Link} to="/collections" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Festive Glow Edit
              </MuiLink>
              <MuiLink component={Link} to="/products" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Trending Velvet Mattes
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" sx={{ color: theme.palette.secondary.main, fontWeight: 600, mb: 2, letterSpacing: '0.06em' }}>
              CATEGORIES
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Active Skincare
              </MuiLink>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                High-Pigment Makeup
              </MuiLink>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Artisanal Perfumes
              </MuiLink>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Salon Haircare
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" sx={{ color: theme.palette.secondary.main, fontWeight: 600, mb: 2, letterSpacing: '0.06em' }}>
              VISIT &amp; CONNECT
            </Typography>
            <Typography variant="body2" sx={{ color: '#A39C96', mb: 1 }}>
              Village – Chakaltore, District – Purulia, PIN – 723201
            </Typography>
            <Typography variant="body2" sx={{ color: '#A39C96', mb: 1 }}>
              Phone: +91 8617456310 (Mon – Sat, 10:00 AM – 8:00 PM IST)
            </Typography>
            <Typography variant="body2" sx={{ color: '#A39C96', mb: 2 }}>
              Mon – Sat: 10:00 AM – 8:00 PM IST
            </Typography>
            <Box sx={{ display: 'flex', gap: { xs: 1.5, sm: 2 }, flexWrap: 'wrap' }}>
              <MuiLink component={Link} to="/about" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Our Heritage
              </MuiLink>
              <MuiLink component={Link} to="/contact" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Contact &amp; Enquiry
              </MuiLink>
              <MuiLink component={Link} to="/admin/login" color="inherit" sx={{ '&:hover': { color: accentColor } }}>
                Admin Portal
              </MuiLink>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: '#2E2A2A', my: 4 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: { xs: 'center', sm: 'left' },
            gap: 1.5,
            fontSize: '0.8125rem',
            color: '#7D7571',
          }}
        >
          <Typography variant="caption">
            &copy; {new Date().getFullYear()} ROOPMOHAL Cosmetics &amp; Beauty. All rights reserved. Handcrafted luxury for beauty connoisseurs.
          </Typography>
          <Typography variant="caption">
            Phase 1 Production Release • Spring Boot 3 + React Architecture
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
