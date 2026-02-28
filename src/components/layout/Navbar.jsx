import React, { useState } from "react"; // Import useState for menu state
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Avatar,
} from "@mui/material";
// Import NavLink instead of Link
import { NavLink, useNavigate } from "react-router-dom";
import ThemeToggleButton from "../ui/ThemeToggleButton";

import { ShoppingCart, PersonOutline } from "@mui/icons-material"; // Import the cart icon
import { useCart } from "../../context/CartContext"; // Import our cart hook
import { useAuth } from "../../context/useAuth";
import { Particle } from '../ui/FrostedGlassPanel';
import { useTheme } from '@mui/material';

function Navbar() {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const particles = Array.from({ length: 10 });
  // This is a style object we will apply to the active NavLink
  const activeLinkStyle = {
    fontWeight: "bold",
    textDecoration: "underline",
    textDecorationThickness: "2px",
    textUnderlineOffset: "4px",
  };
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  const auth = useAuth();
  const navigate = useNavigate(); // Get the navigate function

  // --- STATE FOR THE USER MENU ---
  // We need to know where the menu should open. 'null' means it's closed.
  const [anchorEl, setAnchorEl] = useState(null);
  const isMenuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    auth.logout();
  };

  const handleMenuCloseAndNavigate = (path) => {
    setAnchorEl(null);
    navigate(path);
  };
  // --- END OF MENU STATE ---

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        backdropFilter: "blur(10px)",
        boxShadow: "none",
      }}
    >
      <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          {particles.map((_, index) => <Particle key={index} isDarkMode={isDarkMode} />)}
      </Box>
      <Toolbar>
        <Typography
          variant="h6"
          component={NavLink} // Use NavLink for the title as well
          to="/"
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
            textDecoration: "none",
            color: "text.primary",
          }}
        >
          Xoffencer Bookstore
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <ThemeToggleButton />

        <Box>
          {/*
            We now use NavLink for all our buttons.
            The 'style' prop can accept a function. React Router gives us an 'isActive' boolean.
            If isActive is true, we apply our activeLinkStyle; otherwise, we apply no extra style (undefined).
          */}
          <Button
            component={NavLink}
            to="/store"
            sx={{ color: "text.primary" }}
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
          >
            Store
          </Button>
          <Button
            component={NavLink}
            to="/authors"
            sx={{ color: "text.primary" }}
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
          >
            Authors
          </Button>
          <Button
            component={NavLink}
            to="/publications"
            sx={{ color: "text.primary" }}
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
          >
            Publications
          </Button>
          <Button
            component={NavLink}
            to="/contact"
            sx={{ color: "text.primary" }}
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
          >
            Contact us
          </Button>
          <Button
            component={NavLink}
            to="/about"
            sx={{ color: "text.primary" }}
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
          >
            About us
          </Button>
        </Box>

        {/* --- DYNAMIC USER ICON --- */}
        {auth.user ? (
          // If the user IS logged in, show the Avatar and Menu
          <>
            <IconButton onClick={handleMenuOpen} sx={{ ml: 1 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main" }}>
                {auth.user.firstName.charAt(0)}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={isMenuOpen}
              onClose={handleMenuClose}
            >
              <MenuItem
                onClick={() => handleMenuCloseAndNavigate("/dashboard/orders")}
              >
                My Account
              </MenuItem>
              <MenuItem
                onClick={() =>
                  handleMenuCloseAndNavigate("/affiliate/dashboard/overview")
                }
              >
                Affiliate Dashboard
              </MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </>
        ) : (
          // If the user IS NOT logged in, show the Login Icon
          <IconButton
            component={NavLink}
            to="/login"
            size="large"
            sx={{ color: "text.primary", ml: 1 }}
          >
            <PersonOutline />
          </IconButton>
        )}

        <IconButton
          component={NavLink}
          to="/cart"
          size="large"
          sx={{ color: "text.primary" }}
        >
          <Badge badgeContent={totalItems} color="primary">
            <ShoppingCart />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
