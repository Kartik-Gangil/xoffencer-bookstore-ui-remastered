import React from 'react';
import { Box, Typography, Paper, TextField, Button, Grid } from '@mui/material';

export function GeneralInquirySlide() {
    return (
        <Box sx={{ px: { xs: 0, md: '15%' } }}>
            <Paper elevation={6} sx={{ p: 4, backgroundColor: 'background.paper' }}>
                <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>Contact Us</Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>For general questions, feedback, or support, please use the form below.</Typography>
                <Box component="form" sx={{ mt: 2 }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Your Name" fullWidth required /></Grid>
                        <Grid size={{ xs: 12, sm: 6 }}><TextField label="Your Email" type="email" fullWidth required /></Grid>
                        <Grid size={12}><TextField label="Subject" fullWidth required /></Grid>
                        <Grid size={12}><TextField label="Your Message" multiline rows={4} fullWidth required /></Grid>
                    </Grid>
                    <Button variant="contained" sx={{ mt: 2 }}>Send Message</Button>
                </Box>
            </Paper>
        </Box>
    );
}