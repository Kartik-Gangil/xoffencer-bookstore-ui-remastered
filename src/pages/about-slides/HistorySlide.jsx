import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

export function HistorySlide() {
    return (
        <Box sx={{ px: { xs: 0, md: '15%' } }}>
            <Paper elevation={6} sx={{ p: 4, backgroundColor: 'background.paper' }}>
                <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>Our History</Typography>
                <Typography paragraph>Founded in 2025, Xoffencer began with a simple idea: to create a publishing house for the modern era...</Typography>
                <Typography>More details about the company's journey and milestones will go here.</Typography>
            </Paper>
        </Box>
    );
}