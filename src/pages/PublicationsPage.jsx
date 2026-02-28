import React from 'react';
import { Container, Typography, Grid } from '@mui/material';
import PublicationCard from '../components/publication/PublicationCard';

// --- MOCK DATA ---
const mockPublications = [
  { id: 1, name: 'Starlight Press', logoUrl: 'https://via.placeholder.com/200x100/162735/FFFFFF?text=Starlight+Press' },
  { id: 2, name: 'Quantum Books', logoUrl: 'https://via.placeholder.com/200x100/406E86/FFFFFF?text=Quantum+Books' },
  { id: 3, name: 'Heritage Publishing', logoUrl: 'https://via.placeholder.com/200x100/94B3CA/162735?text=Heritage' },
  { id: 4, name: 'Crimson Quill', logoUrl: 'https://via.placeholder.com/200x100/900C3F/FFFFFF?text=Crimson+Quill' },
];
// --- END OF MOCK DATA ---

function PublicationsPage() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h2" align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        Our Publishing Partners
      </Typography>
      <Grid container spacing={4}>
        {mockPublications.map((pub) => (
          <Grid item key={pub.id} size={{ xs: 12, sm: 6, md: 3 }}>
            <PublicationCard publication={pub} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default PublicationsPage;