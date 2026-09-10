import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Alert,
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Input } from '../../../components/common/Input/Input';
import { Button } from '../../../components/common/Button/Button';
import { enquiryService } from '../../enquiries/services/enquiryService';
import { buildWhatsAppUrl } from '../../../components/layout/WhatsAppButton/WhatsAppButton';

const contactSchema = z.object({
  customerName: z.string().min(2, 'Name is required'),
  phone: z.string().min(8, 'Valid phone or WhatsApp number is required'),
  email: z.string().email('Valid email is required').optional().or(z.literal('')),
  message: z.string().min(6, 'Please write your message'),
});

type ContactFormInputs = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormInputs) => {
    setSubmitting(true);
    setError(null);
    try {
      await enquiryService.submitEnquiry({
        customerName: data.customerName,
        phone: data.phone,
        email: data.email || undefined,
        message: data.message,
      });
      setSuccess(true);
      reset();
    } catch (err: any) {
      setError(err.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
            BEAUTY CONCIERGE
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3.25rem' }, color: '#1C1A1A', mb: 2 }}>
            Contact &amp; Personal Inquiries
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, mx: 'auto' }}>
            Reach out to our beauty specialists for bulk bridal orders, shade consultation, or customer support.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Contact Details Card */}
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 4, borderRadius: 3, border: '1px solid #EAE3DD', backgroundColor: '#FFFFFF', height: '100%' }}>
              <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, mb: 3 }}>
                Get In Touch
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <LocationOnOutlinedIcon sx={{ color: '#B86B60', fontSize: 28 }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Flagship Store &amp; Headquarters
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Heritage House, Park Mansions, Park Street, Kolkata, WB 700016
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <PhoneOutlinedIcon sx={{ color: '#B86B60', fontSize: 28 }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Concierge Helpline
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    +91 98765 43210 (Mon – Sat, 10 AM – 8 PM)
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                <EmailOutlinedIcon sx={{ color: '#B86B60', fontSize: 28 }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Email Support
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    care@roopmohol.com
                  </Typography>
                </Box>
              </Box>

              <Button
                component="a"
                href={buildWhatsAppUrl('Hello ROOPMOHOL, I would like to contact your customer care.')}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                fullWidth
                startIcon={<WhatsAppIcon />}
                sx={{
                  backgroundColor: '#25D366',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  py: 1.5,
                  '&:hover': { backgroundColor: '#1EBE5D' },
                }}
              >
                Chat on WhatsApp Now
              </Button>
            </Paper>
          </Grid>

          {/* Contact / Enquiry Form */}
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 4, borderRadius: 3, border: '1px solid #EAE3DD', backgroundColor: '#FFFFFF' }}>
              <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, mb: 2 }}>
                Send a Message
              </Typography>

              {success ? (
                <Alert severity="success" sx={{ mb: 2 }}>
                  Thank you! Your message has been received. Our beauty advisor will get in touch with you shortly.
                </Alert>
              ) : (
                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {error && <Alert severity="error">{error}</Alert>}

                  <Input
                    label="Full Name *"
                    {...register('customerName')}
                    error={!!errors.customerName}
                    helperText={errors.customerName?.message}
                  />

                  <Input
                    label="WhatsApp / Phone Number *"
                    placeholder="+91 98765 43210"
                    {...register('phone')}
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    {...register('email')}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />

                  <Input
                    label="Message or Inquiry Details *"
                    multiline
                    rows={4}
                    {...register('message')}
                    error={!!errors.message}
                    helperText={errors.message?.message}
                  />

                  <Button type="submit" variant="contained" color="primary" size="large" loading={submitting}>
                    Submit Inquiry
                  </Button>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </PageContainer>
  );
};
