import React from 'react';
import { Container, Box, Typography, Grid, Paper } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpaIcon from '@mui/icons-material/Spa';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';

export const AboutPage = () => {
  return (
    <PageContainer>
      <Container maxWidth="lg" sx={{ py: { xs: 3.5, sm: 5, md: 6 } }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            ABOUT ROOPMOHAL
          </Typography>
          <Typography variant="h2" sx={{ color: 'text.primary', mb: 2 }}>
            Welcome to ROOPMOHAL
          </Typography>
          <Typography variant="h5" sx={{ maxWidth: 760, mx: 'auto', lineHeight: 1.6, color: 'primary.main', fontWeight: 600, mb: 2 }}>
            Trendy Imitation Jewellery 💍, all types of Branded Cosmetics 💅, and all types of Gift Items 🎁 are available here.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720, mx: 'auto', lineHeight: 1.8 }}>
            At <strong>ROOPMOHOL</strong>, we bring together elegance, authentic branded beauty essentials, and captivating gift selections designed to brighten every special celebration.
          </Typography>
        </Box>

        {/* Portfolio & Details Card */}
        <Paper
          sx={{
            p: { xs: 2.25, sm: 3, md: 4 },
            mb: { xs: 4, md: 6 },
            borderRadius: 3,
            border: (t) => `1px solid ${t.palette.divider}`,
            backgroundColor: (t) => t.palette.subtle || t.palette.background.paper,
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h4" sx={{ mb: 1.5, color: 'text.primary' }}>
                Our Portfolio
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.8, mb: 2, fontSize: '1.05rem' }}>
                We work with trendy Imitation Jewellery, Branded Cosmetics, and all types of Gift Items.
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Whether you are seeking statement jewellery for weddings, certified genuine skincare and makeup formulations, or heartfelt gifting items, our portfolio offers quality, variety, and unmatched style.
              </Typography>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ p: 2.5, borderRadius: 2, backgroundColor: (t) => t.palette.background.paper, border: (t) => `1px solid ${t.palette.divider}` }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main', mb: 1, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Business &amp; Contact Info
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, color: 'text.primary', fontWeight: 500 }}>
                  <strong>Address:</strong> Village – Chakaltore, District – Purulia, PIN – 723201
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, color: 'text.primary', fontWeight: 500 }}>
                  <strong>Contact:</strong> 8617456310 (+91 8617456310)
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                  <strong>WhatsApp:</strong> Available for instant enquiries &amp; customer orders
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        <Grid container spacing={{ xs: 3, md: 4 }} alignItems="center" sx={{ mb: { xs: 5, md: 8 } }}>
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
            <Typography variant="h3" sx={{ mb: 2 }}>
              Quality, Variety &amp; Trust
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2 }}>
              Every item at ROOPMOHOL is curated with care. We offer authentic branded cosmetics, trendy imitation jewellery that complements all occasions, and a versatile selection of gift items.
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              Visit us in Chakaltore, Purulia or reach out directly on WhatsApp and phone for immediate assistance, shade consultations, or gift recommendations.
            </Typography>
          </Grid>
        </Grid>

        {/* Pillars */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: { xs: 2.5, sm: 3, md: 4 }, borderRadius: 3, border: (t) => `1px solid ${t.palette.divider}`, textAlign: 'center', height: '100%' }}>
              <VerifiedIcon sx={{ color: 'secondary.main', fontSize: 42, mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                100% Authentic Guarantee
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Genuine branded cosmetics and high-grade imitation jewellery crafted with exquisite design and durability.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: { xs: 2.5, sm: 3, md: 4 }, borderRadius: 3, border: (t) => `1px solid ${t.palette.divider}`, textAlign: 'center', height: '100%' }}>
              <SpaIcon sx={{ color: 'primary.main', fontSize: 42, mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Curated Collections
              </Typography>
              <Typography variant="body2" color="text.secondary">
                A rich variety of bridal &amp; party jewellery, daily cosmetics, and exquisite gifts tailored to your needs.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: { xs: 2.5, sm: 3, md: 4 }, borderRadius: 3, border: (t) => `1px solid ${t.palette.divider}`, textAlign: 'center', height: '100%' }}>
              <AutoAwesomeIcon sx={{ color: 'text.primary', fontSize: 42, mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Personalized Care
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Call or message us at 8617456310 on WhatsApp for instant assistance, fast answers, and personal recommendations.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </PageContainer>
  );
};
