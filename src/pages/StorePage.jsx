import React, { useState, useMemo } from 'react';
import { Box, Typography, Container, Breadcrumbs, Link as MuiLink, ToggleButtonGroup, ToggleButton, TextField, InputAdornment } from '@mui/material';
import { Link } from 'react-router-dom';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewListIcon from '@mui/icons-material/ViewList';
import SearchIcon from '@mui/icons-material/Search';
import BookFilter from '../components/book/BookFilter';
import BookDisplay from '../components/book/BookDisplay'; // We will still use this for clean code

// --- MOCK DATA (no changes here) ---
const mockBooks = [ { id: 1, title: 'The Silent Observer', category: 'Mystery', author: 'Jane Doe', rating: 4.5, reviews: 120, price: 599, publisher: 'Starlight Press', description: 'A thrilling mystery...', imageUrl: 'https://via.placeholder.com/300x400.png?text=Mystery' }, { id: 2, title: 'Echoes of Eternity', category: 'Sci-Fi', author: 'John Smith', rating: 4.8, reviews: 250, price: 799, publisher: 'Quantum Books', description: 'Travel to the galaxy...', imageUrl: 'https://via.placeholder.com/300x400.png?text=Sci-Fi' }, { id: 4, title: 'City of Shifting Sands', category: 'Fantasy', author: 'Sam Wilson', rating: 4.2, reviews: 88, price: 450, publisher: 'Heritage Publishing', description: 'An epic fantasy...', imageUrl: 'https://via.placeholder.com/300x400.png?text=Fantasy' }, { id: 5, title: 'The Last Cipher', category: 'Thriller', author: 'Emily White', rating: 3.9, reviews: 95, price: 399, publisher: 'Crimson Quill', description: 'A tense thriller...', imageUrl: 'https://via.placeholder.com/300x400.png?text=Thriller' }, { id: 8, title: 'The Gilded Cage', category: 'Mystery', author: 'Jane Doe', rating: 4.6, reviews: 150, price: 650, publisher: 'Starlight Press', description: 'Another mystery...', imageUrl: 'https://via.placeholder.com/300x400.png?text=Mystery' }, ];
const mockPublishers = [ { id: 1, name: 'Starlight Press' }, { id: 2, name: 'Quantum Books' }, { id: 3, name: 'Heritage Publishing' }, { id: 4, name: 'Crimson Quill' }];
const mockCategories = [ { id: 1, name: 'Books', level: 0, children: [ { id: 2, name: 'Test Preparation', level: 1, children: [ { id: 3, name: 'Engineering Entrance', level: 2, children: [] }, { id: 4, name: 'Medical Entrance', level: 2, children: [] }, ] }, { id: 5, name: 'Literature & Fiction', level: 1, children: [] } ] } ];
const mockBindings = ['Paperback', 'Hardcover', 'Spiral Binding'];
const mockPaperSizes = ['A4', 'A5', 'B5'];
const mockPaperQualities = ['70GSM', '80GSM Matte', '120GSM Glossy'];
// --- END MOCK DATA ---

function StorePage() {
  // --- STATE MANAGEMENT (no changes here) ---
  const [layout, setLayout] = useState('grid');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedPublishers, setSelectedPublishers] = useState([]);
  const [rating, setRating] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const handleLayoutChange = (event, newLayout) => { if (newLayout !== null) setLayout(newLayout); };
  const handlePriceChange = (event, newValue) => { setPriceRange(newValue); };
  const handlePublisherChange = (event) => { const { name, checked } = event.target; setSelectedPublishers(prev => checked ? [...prev, name] : prev.filter(pub => pub !== name)); };
  const handleRatingChange = (newRating) => { setRating(prev => prev === newRating ? 0 : newRating); };
  const handleSearchChange = (event) => { setSearchTerm(event.target.value); };
  const filteredBooks = useMemo(() => { const lowercasedSearchTerm = searchTerm.toLowerCase(); return mockBooks.filter(book => book.price >= priceRange[0] && book.price <= priceRange[1]).filter(book => selectedPublishers.length === 0 || selectedPublishers.includes(book.publisher)).filter(book => book.rating >= rating).filter(book => searchTerm === '' || book.title.toLowerCase().includes(lowercasedSearchTerm) || book.author.toLowerCase().includes(lowercasedSearchTerm)); }, [priceRange, selectedPublishers, rating, searchTerm]);
  // --- END STATE MANAGEMENT ---

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      {/* This is our new, stable, flexbox-based two-column layout. It cannot wrap. */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
        
        {/* Column 1: Filter Sidebar */}
        {/* We give it a specific width and tell it not to shrink. */}
        <Box sx={{ width: { xs: '100%', md: '25%' }, flexShrink: 0 }}>
          <BookFilter categories={mockCategories} priceRange={priceRange} onPriceChange={handlePriceChange} publishers={mockPublishers} selectedPublishers={selectedPublishers} onPublisherChange={handlePublisherChange} rating={rating} onRatingChange={handleRatingChange} bindings={mockBindings} paperSizes={mockPaperSizes} paperQualities={mockPaperQualities} />
        </Box>

        {/* Column 2: Main Content Area */}
        {/* This box will automatically grow to fill the remaining space. */}
        <Box sx={{ flexGrow: 1, minWidth: 0 }}> {/* minWidth: 0 is a flexbox trick to prevent overflow */}
          {/* Header section (Breadcrumbs, Search, Toggles) */}
          <Box sx={{ mb: 2 }}>
            <Breadcrumbs aria-label="breadcrumb">
              <MuiLink component={Link} to="/" color="inherit">Home</MuiLink>
              <Typography color="text.primary">Books</Typography>
            </Breadcrumbs>
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2, mt: 2 }}>
              <TextField variant="outlined" placeholder="Search by Title, Author, ISBN..." value={searchTerm} onChange={handleSearchChange} sx={{ flexGrow: 1 }} InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon /></InputAdornment>), }} />
              <ToggleButtonGroup value={layout} exclusive onChange={handleLayoutChange}>
                <ToggleButton value="grid"><ViewModuleIcon /></ToggleButton>
                <ToggleButton value="list"><ViewListIcon /></ToggleButton>
              </ToggleButtonGroup>
            </Box>
            <Typography component="p" color="text.secondary" sx={{ mt: 1 }}>
              Showing {filteredBooks.length} products
            </Typography>
          </Box>
          
          {/* We render our isolated BookDisplay component here */}
          <BookDisplay books={filteredBooks} layout={layout} />
        </Box>
      </Box>
    </Container>
  );
}

export default StorePage;