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
  Tooltip,
  InputBase,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Button } from '../../../components/common/Button/Button';
import { Modal } from '../../../components/common/Modal/Modal';
import { Input } from '../../../components/common/Input/Input';
import { enquiryService } from '../../../features/enquiries/services/enquiryService';
import { buildWhatsAppUrl } from '../../../components/layout/WhatsAppButton/WhatsAppButton';
import { SortableHeaderCell } from '../../components/SortableHeaderCell';
import { sortTableData } from '../../utils/sortUtils';

export const AdminEnquiriesPage = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusTab, setStatusTab] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortState, setSortState] = useState({ field: 'createdAt', direction: 'desc' });

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);

  // Detail / Status modal
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [newStatus, setNewStatus] = useState('NEW');
  const [adminNotes, setAdminNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const statusParam = statusTab === 'ALL' ? undefined : statusTab;
      const res = await enquiryService.getEnquiriesAdmin(statusParam, page, 25);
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

  const handleSort = (field, direction) => {
    setSortState({ field, direction });
  };

  const handleOpenDetail = (enq) => {
    setSelectedEnquiry(enq);
    setNewStatus(enq.status);
    setAdminNotes(enq.adminNotes || '');
  };

  const handleUpdateStatus = async () => {
    if (!selectedEnquiry) return;
    setUpdating(true);
    try {
      await enquiryService.updateStatus(selectedEnquiry.id, newStatus, adminNotes);
      // Requirement 2: Preserve exact row position in state without moving to the bottom
      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === selectedEnquiry.id
            ? { ...e, status: newStatus, adminNotes }
            : e
        )
      );
      setSelectedEnquiry(null);
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer inquiry?')) return;
    try {
      await enquiryService.deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Filter enquiries by search
  const filteredEnquiries = enquiries.filter((e) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      e.customerName?.toLowerCase().includes(term) ||
      e.phone?.toLowerCase().includes(term) ||
      e.email?.toLowerCase().includes(term) ||
      e.productName?.toLowerCase().includes(term) ||
      e.message?.toLowerCase().includes(term)
    );
  });

  // Sort enquiries
  const sortedEnquiries = sortTableData(filteredEnquiries, sortState.field, sortState.direction);

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Customer Inquiries &amp; Concierge
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Track incoming customer requests, shade consultations, and follow-ups. ({totalElements} total)
        </Typography>
      </Box>

      {/* Tabs Filter */}
      <Paper
        sx={{
          mb: 2,
          borderRadius: 3,
          border: (theme) => `1px solid ${theme.palette.divider}`,
          backgroundColor: (theme) => theme.palette.background.paper,
        }}
      >
        <Tabs
          value={statusTab}
          onChange={(_, v) => {
            setStatusTab(v);
            setPage(0);
          }}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          textColor="primary"
          indicatorColor="primary"
          sx={{ px: { xs: 0.5, sm: 2 } }}
        >
          <Tab value="ALL" label="All Inquiries" sx={{ fontWeight: 600 }} />
          <Tab value="NEW" label="New (Pending)" sx={{ fontWeight: 600 }} />
          <Tab value="CONTACTED" label="Contacted" sx={{ fontWeight: 600 }} />
          <Tab value="CLOSED" label="Closed" sx={{ fontWeight: 600 }} />
        </Tabs>
      </Paper>

      {/* Search Bar */}
      <Paper
        sx={{
          p: 0,
          pl: 2,
          mb: 3,
          borderRadius: '24px',
          border: (theme) => `1px solid ${theme.palette.divider}`,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: (theme) => theme.palette.background.paper,
        }}
      >
        <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
        <InputBase
          placeholder="Search inquiries by customer name, phone, email, or message..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          fullWidth
          sx={{
            fontSize: '0.85rem',
            height: 36,
            color: (theme) => theme.palette.text.primary,
            '& .MuiInputBase-input': {
              padding: '0 10px !important',
              height: 36,
            },
            '& input::placeholder': {
              textAlign: 'left',
            },
          }}
        />
      </Paper>

      {/* Enquiries Table */}
      <Paper
        sx={{
          borderRadius: 3,
          border: (theme) => `1px solid ${theme.palette.divider}`,
          overflow: 'hidden',
          backgroundColor: (theme) => theme.palette.background.paper,
        }}
      >
        <TableContainer>
          <Table>
            <TableHead
              sx={{
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : (theme.palette.subtle || '#FAF7F5'),
              }}
            >
              <TableRow>
                <SortableHeaderCell
                  label="Customer"
                  field="customerName"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="Contact Info"
                  field="phone"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <SortableHeaderCell
                  label="Product Question"
                  field="productName"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                <SortableHeaderCell
                  label="Date"
                  field="createdAt"
                  type="date"
                  currentSort={sortState}
                  onSort={handleSort}
                />
                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedEnquiries.map((enq) => (
                <TableRow key={enq.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{enq.customerName}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2">{enq.phone}</Typography>
                      <Tooltip title="Chat on WhatsApp" arrow enterDelay={200}>
                        <IconButton
                          component="a"
                          href={buildWhatsAppUrl(`Hello ${enq.customerName}, this is ROOPMOHOL Beauty Concierge responding to your inquiry.`)}
                          target="_blank"
                          size="small"
                          sx={{ color: '#25D366' }}
                        >
                          <WhatsAppIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    {enq.email && <Typography variant="caption" color="text.secondary">{enq.email}</Typography>}
                  </TableCell>
                  <TableCell>
                    {enq.productName && (
                      <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, display: 'block' }}>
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
                        backgroundColor: (theme) => {
                          const isDark = theme.palette.mode === 'dark';
                          if (enq.status === 'NEW') return isDark ? 'rgba(184, 107, 96, 0.2)' : '#FDF0ED';
                          if (enq.status === 'CONTACTED') return isDark ? 'rgba(59, 130, 246, 0.2)' : '#EFF6FF';
                          return isDark ? 'rgba(34, 197, 94, 0.2)' : '#F0FDF4';
                        },
                        color: (theme) => {
                          const isDark = theme.palette.mode === 'dark';
                          if (enq.status === 'NEW') return theme.palette.primary.main;
                          if (enq.status === 'CONTACTED') return isDark ? '#93C5FD' : '#1D4ED8';
                          return isDark ? '#86EFAC' : '#15803D';
                        },
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="View & Manage Inquiry" arrow enterDelay={200}>
                      <IconButton size="small" onClick={() => handleOpenDetail(enq)}>
                        <VisibilityOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Inquiry" arrow enterDelay={200}>
                      <IconButton size="small" color="error" onClick={() => handleDelete(enq.id)}>
                        <DeleteOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}

              {enquiries.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                    No customer inquiries found for this status.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 2, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
            <Pagination count={totalPages} page={page + 1} onChange={(_, p) => setPage(p - 1)} color="primary" siblingCount={0} boundaryCount={1} />
          </Box>
        )}
      </Paper>

      {/* Inquiry Detail & Status Update Dialog */}
      <Modal open={selectedEnquiry !== null} onClose={() => setSelectedEnquiry(null)} title="Inquiry Management">
        {selectedEnquiry && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 2.25 } }}>
            <Box
              sx={{
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : (theme.palette.subtle || '#FAF7F5'),
                p: { xs: 1.5, sm: 2 },
                borderRadius: 2,
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Customer: {selectedEnquiry.customerName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Phone: {selectedEnquiry.phone} | Email: {selectedEnquiry.email || 'N/A'}
              </Typography>
              {selectedEnquiry.productName && (
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, display: 'block', mt: 0.5 }}>
                  Inquiring about: {selectedEnquiry.productName}
                </Typography>
              )}
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Message:
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mt: 0.5,
                  p: { xs: 1.25, sm: 1.5 },
                  border: (theme) => `1px solid ${theme.palette.divider}`,
                  borderRadius: 2,
                  backgroundColor: (theme) => theme.palette.background.paper,
                }}
              >
                {selectedEnquiry.message}
              </Typography>
            </Box>

            <Input
              select
              label="Update Workflow Status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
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

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, pt: 0.5 }}>
              <Button variant="outlined" onClick={() => setSelectedEnquiry(null)} disabled={updating} size="small">
                Close
              </Button>
              <Button variant="contained" color="primary" onClick={handleUpdateStatus} loading={updating} size="small">
                Save Status &amp; Notes
              </Button>
            </Box>
          </Box>
        )}
      </Modal>
    </Box>
  );
};
