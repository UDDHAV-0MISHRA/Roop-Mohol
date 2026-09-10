import React from 'react';
import { Container, Box, Typography, Grid, Paper } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpaIcon from '@mui/icons-material/Spa';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';

export const AboutPage: React.FC = () => {
  return (
    <PageContainer>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
            HAUTE BEAUTY HERITAGE
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3.25rem' }, color: '#1C1A1A', mb: 2 }}>
            The Story of ROOPMOHOL
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720, mx: 'auto', lineHeight: 1.8 }}>
            Named after the opulent palace of regal beauty, <strong>ROOPMOHOL</strong> is founded on the belief that modern cosmetics should combine royal grace, dermatological purity, and rich cultural glamour.
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="center" sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
              alt="Roopmohol Heritage"
              sx={{
                width: '100%',
                borderRadius: 4,
                boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.25rem' }, mb: 2 }}>
              Purity, Pigment &amp; Prestige
            </Typography>
            <Typography variant="body1" sx={{ color: '#59524D', lineHeight: 1.8, mb: 2 }}>
              Every formulation presented at ROOPMOHOL is tested for authentic efficacy and skin safety. We source directly from prestigious international houses and heritage South Asian cosmetic masters.
            </Typography>
            <Typography variant="body1" sx={{ color: '#59524D', lineHeight: 1.8 }}>
              Whether you are preparing for a grand wedding ceremony or seeking daily clinical clarity, our curated edits empower your unique radiance.
            </Typography>
          </Grid>
        </Grid>

        {/* Pillars */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 3, border: '1px solid #EAE3DD', textAlign: 'center', height: '100%' }}>
              <VerifiedIcon sx={{ color: '#D4AF37', fontSize: 42, mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                100% Authentic Guarantee
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Certified original batch imports with verified batch numbers and direct brand distributor authenticity certificates.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 3, border: '1px solid #EAE3DD', textAlign: 'center', height: '100%' }}>
              <SpaIcon sx={{ color: '#B86B60', fontSize: 42, mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Skin-First Formulations
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Non-comedogenic, dermatologically evaluated ingredients that treat, nourish, and respect your natural skin barrier.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 3, border: '1px solid #EAE3DD', textAlign: 'center', height: '100%' }}>
              <AutoAwesomeIcon sx={{ color: '#1C1A1A', fontSize: 42, mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Personalized Artistry
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Our in-house beauty consultants and WhatsApp concierge ensure you receive precise shade matching tailored to your skin tone.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </PageContainer>
  );
};
