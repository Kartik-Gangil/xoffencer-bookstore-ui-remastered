import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

export function TeamSlide() {
    return (
        <Box sx={{ px: { xs: 0, md: '15%' } }}>
            <Paper elevation={6} sx={{ p: 4, backgroundColor: 'background.paper' }}>
                <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>Meet the Team</Typography>
                <Typography>Profiles of the director and key team members will be showcased here.</Typography>
            </Paper>
        </Box>
    );
}