import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Select,
  MenuItem,
  Badge,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { Link, useNavigate } from "react-router-dom";

const menuItems = [
  "Home",
  "Destinations",
  // "Packages",
  // "Hotels",
  // "Flights",
  "About",
  "Contact",
];

export default function TopBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const navigate = useNavigate();

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  let handleRoute = (item) => {
      navigate(`/${item}`)
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(10px)",
          color: "#222",
          borderBottom: "1px solid #eee",
        }}
      >
        <Toolbar sx={{ py: 1 }}>
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexGrow: 1,
              cursor: "pointer",
            }}
          >
            <FlightTakeoffIcon
              sx={{
                color: "#1976d2",
                fontSize: 34,
                mr: 1,
              }}
            />

            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              TripMate
            </Typography>
          </Box>

          {/* Desktop Menu */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 3,
              mr: 4,
            }}
          >
            {menuItems.map((item) => (
              <Button
                key={item}
                onClick={() => handleRoute(item)}
                sx={{
                  color: "#333",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": {
                    color: "#1976d2",
                    background: "transparent",
                  },
                }}
              >
                {item}
              </Button>
            ))}
          </Box>

          {/* Right Section */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <IconButton>
              <SearchIcon />
            </IconButton>

            {/* <Select
              size="small"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              sx={{
                minWidth: 80,
                borderRadius: 2,
              }}
            >
              <MenuItem value="EN">EN</MenuItem>
              <MenuItem value="FR">FR</MenuItem>
              <MenuItem value="DE">DE</MenuItem>
            </Select> */}

            <IconButton>
              <Badge badgeContent={3} color="error">
                <NotificationsNoneIcon />
              </Badge>
            </IconButton>

            <Button
              variant="text"
              sx={{
                textTransform: "none",
                fontWeight: 600,
              }}
              onClick={()=>navigate("/Login")}
            >
              Login
            </Button>

            <Button
              variant="contained"
              sx={{
                textTransform: "none",
                borderRadius: 3,
                px: 3,
                boxShadow: "none",
              }}
              onClick={()=>navigate("/Register")}
            >
              Register
            </Button>
          </Box>

          {/* Mobile Menu */}
          <IconButton sx={{ display: { md: "none" } }} onClick={toggleDrawer}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer}>
        <Box sx={{ width: 280 }}>
          <Link to={"/"}>
            <Typography
              variant="h6"
              sx={{
                p: 2,
                fontWeight: 700,
              }}
            >
              TripMate
            </Typography>
          </Link>
          <Divider />

          <List>
            {menuItems.map((item) => (
              <ListItem key={item} disablePadding>
                <ListItemButton>
                  <ListItemText primary={item} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider />

          <Box sx={{ p: 2 }}>
            <Button fullWidth variant="outlined" sx={{ mb: 2 }}>
              Login
            </Button>

            <Button fullWidth variant="contained">
              Register
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* Spacer */}
      <Toolbar />
    </>
  );
}
