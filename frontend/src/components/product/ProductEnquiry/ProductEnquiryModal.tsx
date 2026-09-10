import React, { useState } from 'react';
import { Box, Typography, Alert } from '@mui/material';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from '../../common/Modal/Modal';
import { Input } from '../../common/Input/Input';
import { Button } from '../../common/Button/Button';
import { enquiryService } from '../../../features/enquiries/services/enquiryService';

const enquirySchema = z.object({
  customerName: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(8, 'Please enter a valid phone or WhatsApp number'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  message: z.string().min(5, 'Please provide a message or enquiry query'),
});

type EnquiryFormInputs = z.infer<typeof enquirySchema>;

interface ProductEnquiryModalProps {
  open: boolean;
  onClose: () => void;
  productId?: number;
  productName?: string;
}

export const ProductEnquiryModal: React.FC<ProductEnquiryModalProps> = ({
  open,
  onClose,
  productId,
  productName,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormInputs>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      message: productName ? `Hello, I would like to inquire about ${productName}.` : '',
    },
  });

  const onSubmit = async (data: EnquiryFormInputs) => {
    setSubmitting(true);
    setErrorMessage(null);
    try {
      await enquiryService.submitEnquiry({
        customerName: data.customerName,
        phone: data.phone,
        email: data.email || undefined,
        message: data.message,
        productId,
      });
      setSuccessMessage('Your enquiry has been received! Our beauty specialist will contact you soon.');
      reset();
      setTimeout(() => {
        setSuccessMessage(null);
        onClose();
      }, 2500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={productName ? `Inquire about ${productName}` : 'Product Consultation & Enquiry'}
    >
      {successMessage ? (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      ) : (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <Typography variant="body2" color="text.secondary">
            Have questions about shades, formulations, or availability? Submit your details and our beauty concierge will contact you.
          </Typography>

          <Input
            label="Your Full Name *"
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
            label="Email Address (Optional)"
            type="email"
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <Input
            label="Your Message or Shade Question *"
            multiline
            rows={3}
            {...register('message')}
            error={!!errors.message}
            helperText={errors.message?.message}
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 1 }}>
            <Button variant="outlined" onClick={onClose} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" loading={submitting}>
              Submit Enquiry
            </Button>
          </Box>
        </Box>
      )}
    </Modal>
  );
};
