import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tabs,
  Tab,
  MenuItem,
  Pagination,
  Alert,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Button } from '../../../components/common/Button/Button';
import { Modal } from '../../../components/common/Modal/Modal';
import { Input } from '../../../components/common/Input/Input';
import { enquiryService } from '../../../features/enquiries/services/enquiryService';
import { ProductEnquiry, EnquiryStatus } from '../../../types/enquiry';
import { buildWhatsAppUrl } from '../../../components/layout/WhatsAppButton/WhatsAppButton';

export const AdminEnquiriesPage: React.FC = () => {
  const [enquiries, setEnquiries] = useState<ProductEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusTab, setStatusTab] = useState<'ALL' | EnquiryStatus>('ALL');

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  // Detail / Status modal
  const [selectedEnquiry, setSelectedEnquiry] = useState<ProductEnquiry | null>(null);
  const [newStatus, setNewStatus] = useState<EnquiryStatus>('NEW');
  const [adminNotes, setAdminNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const statusParam = statusTab === 'ALL' ? undefined : statusTab;
      const res = await enquiryService.getEnquiriesAdmin(statusParam, page, 15);
      setEnquiries(res.content);
      setTotalPages(res.totalPages);
      setTotalElements(res.totalElements);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusTab, page]);

  const handleOpenDetail = (enq: ProductEnquiry) => {
    setSelectedEnquiry(enq);
    setNewStatus(enq.status);
    setAdminNotes(enq.adminNotes || '');
  };

  const handleUpdateStatus = async () => {
    if (!selectedEnquiry) return;
    setUpdating(true);
    try {
      await enquiryService.updateStatus(selectedEnquiry.id, newStatus, adminNotes);
      setSelectedEnquiry(null);
      fetchEnquiries();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this customer inquiry?')) return;
    try {
      await enquiryService.deleteEnquiry(id);
      fetchEnquiries();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          Customer Inquiries &amp; Concierge
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Track incoming customer requests, shade consultations, and follow-ups. ({totalElements} total)
        </Typography>
      </Box>

      {/* Tabs Filter */}
      <Paper sx={{ mb: 3, borderRadius: 3, border: '1px solid #EAE3DD' }}>
        <Tabs
          value={statusTab}
          onChange={(_, v) => {
            setStatusTab(v);
            setPage(0);
          }}
          textColor="primary"
          indicatorColor="primary"
          sx={{ px: 2 }}
        >
          <Tab value="ALL" label="All Inquiries" sx={{ fontWeight: 600 }} />
          <Tab value="NEW" label="New (Pending)" sx={{ fontWeight: 600 }} />
          <Tab value="CONTACTED" label="Contacted" sx={{ fontWeight: 600 }} />
          <Tab value="CLOSED" label="Closed" sx={{ fontWeight: 600 }} />
        </Tabs>
      </Paper>

      {/* Enquiries Table */}
      <Paper sx={{ borderRadius: 3, border: '1px solid #EAE3DD', overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: '#FAF7F5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Contact Info</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Product Question</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {enquiries.map((enq) => (
                <TableRow key={enq.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{enq.customerName}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2">{enq.phone}</Typography>
                      <IconButton
                        component="a"
                        href={buildWhatsAppUrl(`Hello ${enq.customerName}, this is ROOPMOHOL Beauty Concierge responding to your inquiry.`)}
                        target="_blank"
                        size="small"
                        sx={{ color: '#25D366' }}
                      >
                        <WhatsAppIcon fontSize="small" />
                      </IconButton>
                    </Box>
                    {enq.email && <Typography variant="caption" color="text.secondary">{enq.email}</Typography>}
                  </TableCell>
                  <TableCell>
                    {enq.productName && (
                      <Typography variant="caption" sx={{ color: '#B86B60', fontWeight: 600, display: 'block' }}>
                        {enq.productName}
                      </Typography>
                    )}
                    <Typography variant="body2" sx={{ maxWidth: 300, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {enq.message}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={enq.status}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.7rem',
                        backgroundColor:
                          enq.status === 'NEW'
                            ? '#FDF0ED'
                            : enq.status === 'CONTACTED'
                            ? '#EFF6FF'
                            : '#F0FDF4',
                        color:
                          enq.status === 'NEW'
                            ? '#B86B60'
                            : enq.status === 'CONTACTED'
                            ? '#1D4ED8'
                            : '#15803D',
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#7D7571', fontSize: '0.8rem' }}>
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => handleOpenDetail(enq)}>
                      <VisibilityOutlinedIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(enq.id)}>
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {enquiries.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4, color: '#7D7571' }}>
                    No customer inquiries found for this status.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 2, borderTop: '1px solid #EAE3DD' }}>
            <Pagination count={totalPages} page={page + 1} onChange={(_, p) => setPage(p - 1)} color="primary" />
          </Box>
        )}
      </Paper>

      {/* Inquiry Detail & Status Update Dialog */}
      <Modal open={selectedEnquiry !== null} onClose={() => setSelectedEnquiry(null)} title="Inquiry Management">
        {selectedEnquiry && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ backgroundColor: '#FAF7F5', p: 2, borderRadius: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Customer: {selectedEnquiry.customerName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Phone: {selectedEnquiry.phone} | Email: {selectedEnquiry.email || 'N/A'}
              </Typography>
              {selectedEnquiry.productName && (
                <Typography variant="caption" sx={{ color: '#B86B60', fontWeight: 600, display: 'block', mt: 0.5 }}>
                  Inquiring about: {selectedEnquiry.productName}
                </Typography>
              )}
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Message:
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.5, p: 1.5, border: '1px solid #EAE3DD', borderRadius: 2, backgroundColor: '#FFFFFF' }}>
                {selectedEnquiry.message}
              </Typography>
            </Box>

            <Input
              select
              label="Update Workflow Status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as EnquiryStatus)}
            >
              <MenuItem value="NEW">NEW (Pending action)</MenuItem>
              <MenuItem value="CONTACTED">CONTACTED (Follow-up made)</MenuItem>
              <MenuItem value="CLOSED">CLOSED (Resolved / Converted)</MenuItem>
            </Input>

            <Input
              label="Internal Admin Notes"
              placeholder="e.g. Consulted customer on WhatsApp regarding Ruby Woo stock."
              multiline
              rows={3}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 1 }}>
              <Button variant="outlined" onClick={() => setSelectedEnquiry(null)} disabled={updating}>
                Close
              </Button>
              <Button variant="contained" color="primary" onClick={handleUpdateStatus} loading={updating}>
                Save Status &amp; Notes
              </Button>
            </Box>
          </Box>
        )}
      </Modal>
    </Box>
  );
};
