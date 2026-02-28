import React from 'react';
import { Box, Typography, Paper, TextField, Button, Grid } from '@mui/material';

export function PublicationInquirySlide() {
    return (
        <Box sx={{ px: { xs: 0, md: '15%' } }}>
            <Paper elevation={6} sx={{ p: 4, backgroundColor: 'background.paper' }}>
                <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>Publish With Us</Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>Authors and agents are welcome to submit their manuscripts for consideration.</Typography>
                <Box component="form" sx={{ mt: 2 }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Author Name" fullWidth required /></Grid>
                        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Book Title" fullWidth required /></Grid>
                        <Grid size={12}><TextField label="Genre" fullWidth required /></Grid>
                        <Grid size={12}><TextField label="Brief Synopsis" multiline rows={4} fullWidth required /></Grid>
                        {/* In a real app, you would have a file upload button here */}
                    </Grid>
                    <Button variant="contained" sx={{ mt: 2 }}>Submit Proposal</Button>
                </Box>
            </Paper>
        </Box>
    );
}