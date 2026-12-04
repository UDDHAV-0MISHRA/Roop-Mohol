import React, { useState } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import TouchAppOutlinedIcon from '@mui/icons-material/TouchAppOutlined';

export const ProductFeatures = ({ features, description }) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState('panel-desc');

  const handleChange = (panel) => (_, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const benefits = features.filter((f) => f.featureType === 'BENEFIT');
  const ingredients = features.filter((f) => f.featureType === 'INGREDIENT');
  const howToUse = features.filter((f) => f.featureType === 'HOW_TO_USE');

  const accordionSx = {
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: '10px !important',
    mb: 1.5,
    backgroundColor: theme.palette.background.paper,
    '&::before': { display: 'none' },
  };

  return (
    <Box sx={{ mt: 3 }}>
      {/* Detailed Description */}
      {description && (
        <Accordion
          expanded={expanded === 'panel-desc'}
          onChange={handleChange('panel-desc')}
          disableGutters
          sx={accordionSx}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Product Details &amp; Ethos
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
              {description}
            </Typography>
          </AccordionDetails>
        </Accordion>
      )}

      {/* Benefits */}
      {benefits.length > 0 && (
        <Accordion
          expanded={expanded === 'panel-benefits'}
          onChange={handleChange('panel-benefits')}
          disableGutters
          sx={accordionSx}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleOutlineIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Key Benefits &amp; Results
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <List dense disablePadding>
              {benefits.map((b, i) => (
                <ListItem key={b.id || i} sx={{ px: 0, py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'primary.main' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={b.featureValue}
                    primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                  />
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      )}

      {/* Ingredients */}
      {ingredients.length > 0 && (
        <Accordion
          expanded={expanded === 'panel-ingredients'}
          onChange={handleChange('panel-ingredients')}
          disableGutters
          sx={accordionSx}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ScienceOutlinedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Clean Formulation &amp; Ingredients
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            {ingredients.map((ing, i) => (
              <Typography key={ing.id || i} variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 1 }}>
                {ing.featureValue}
              </Typography>
            ))}
          </AccordionDetails>
        </Accordion>
      )}

      {/* How to Use */}
      {howToUse.length > 0 && (
        <Accordion
          expanded={expanded === 'panel-usage'}
          onChange={handleChange('panel-usage')}
          disableGutters
          sx={accordionSx}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TouchAppOutlinedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Ritual &amp; How To Use
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            {howToUse.map((use, i) => (
              <Typography key={use.id || i} variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1 }}>
                {use.featureValue}
              </Typography>
            ))}
          </AccordionDetails>
        </Accordion>
      )}
    </Box>
  );
};
