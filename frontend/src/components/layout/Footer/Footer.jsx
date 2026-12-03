import React from 'react';
import { Box, Container, Grid, Typography, Link as MuiLink, Divider } from '@mui/material';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1C1A1A',
        color: '#F4EEE9',
        pt: 7,
        pb: { xs: 12, md: 6 }, // Bottom padding for mobile bottom nav
        mt: 8,
        borderTop: '1px solid #2E2A2A',
      }}
    >
      <Container maxWidth="xl">
        {/* Trust Badges Bar */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <VerifiedUserOutlinedIcon sx={{ color: '#D4AF37', fontSize: 32 }} />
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <LocalShippingOutlinedIcon sx={{ color: '#D4AF37', fontSize: 32 }} />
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <SpaOutlinedIcon sx={{ color: '#D4AF37', fontSize: 32 }} />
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <SupportAgentOutlinedIcon sx={{ color: '#D4AF37', fontSize: 32 }} />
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

        <Divider sx={{ borderColor: '#2E2A2A', mb: 6 }} />

        {/* Footer Navigation Columns */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#FFFFFF',
                mb: 1.5,
              }}
            >
              ROOPMOHOL
            </Typography>
            <Typography variant="body2" sx={{ color: '#A39C96', lineHeight: 1.7, maxWidth: 360, mb: 2 }}>
              Trendy Imitation Jewellery 💍, all types of Branded Cosmetics 💅, and all types of Gift Items 🎁 are available here.
            </Typography>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" sx={{ color: '#D4AF37', fontWeight: 600, mb: 2, letterSpacing: '0.06em' }}>
              COLLECTIONS
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} to="/collections" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Royal Bridal Glam
              </MuiLink>
              <MuiLink component={Link} to="/collections" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Everyday Clean Beauty
              </MuiLink>
              <MuiLink component={Link} to="/collections" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Festive Glow Edit
              </MuiLink>
              <MuiLink component={Link} to="/products" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Trending Velvet Mattes
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" sx={{ color: '#D4AF37', fontWeight: 600, mb: 2, letterSpacing: '0.06em' }}>
              CATEGORIES
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Active Skincare
              </MuiLink>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                High-Pigment Makeup
              </MuiLink>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Artisanal Perfumes
              </MuiLink>
              <MuiLink component={Link} to="/categories" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Salon Haircare
              </MuiLink>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" sx={{ color: '#D4AF37', fontWeight: 600, mb: 2, letterSpacing: '0.06em' }}>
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
            <Box sx={{ display: 'flex', gap: 2 }}>
              <MuiLink component={Link} to="/about" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Our Heritage
              </MuiLink>
              <MuiLink component={Link} to="/contact" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
                Contact &amp; Enquiry
              </MuiLink>
              <MuiLink component={Link} to="/admin/login" color="inherit" sx={{ '&:hover': { color: '#B86B60' } }}>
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
            gap: 2,
            fontSize: '0.8125rem',
            color: '#7D7571',
          }}
        >
          <Typography variant="caption">
            &copy; {new Date().getFullYear()} ROOPMOHOL Cosmetics Ltd. All rights reserved. Handcrafted luxury for beauty connoisseurs.
          </Typography>
          <Typography variant="caption">
            Phase 1 Production Release • Spring Boot 3 + React Architecture
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
