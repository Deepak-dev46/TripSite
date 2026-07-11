import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  CardMedia,
  Tabs,
  Tab,
  Paper,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Button,
  Divider,
} from "@mui/material";
import { Search, Star, LocationOn, Close, FlightTakeoff, FlightLand, Map } from "@mui/icons-material";

// Comprehensive Curated Destinations Mock Data
const ALL_DESTINATIONS = [
  {
    id: 1,
    title: "Amalfi Coast, Italy",
    type: "All-Inclusive Resort Packages",
    category: "Luxury",
    rating: 4.9,
    price: "$1,850",
    image: "https://www.anubhavvacations.in/blog/wp-content/uploads/2024/12/famous-tourist-places-in-karnataka.webp",
    // Added specific routing data for the modal
    from: "New York (JFK)",
    to: "Naples International Airport (NAP)",
    route: ["Naples", "Sorrento", "Positano", "Amalfi"],
  },
  {
    id: 2,
    title: "Bora Bora, French Polynesia",
    type: "Overwater Luxury Bungalows",
    category: "Beach",
    rating: 5.0,
    price: "$3,200",
    image: "https://hblimg.mmtcdn.com/content/hubble/img/agra/mmt/activities/m_activities-agra-taj-mahal_l_400_640.jpg",
    from: "Los Angeles (LAX)",
    to: "Motu Mute Airport (BOB)",
    route: ["Tahiti", "Bora Bora Lagoon", "Vaitape"],
  },
  {
    id: 3,
    title: "Reykjavík, Iceland",
    type: "Northern Lights & Spa Expeditions",
    category: "Adventure",
    rating: 4.8,
    price: "$2,100",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWK1SLXNFDq-dihuPhJRz4ouXsjSS47ZI0HbQBY2GpV8sEylIl7XCgNxA&s=10",
    from: "Boston (BOS)",
    to: "Keflavík International Airport (KEF)",
    route: ["Reykjavík", "Golden Circle", "Blue Lagoon", "Vik"],
  },
  {
    id: 4,
    title: "Kyoto, Japan",
    type: "Heritage Luxury Packages",
    category: "Culture",
    rating: 4.9,
    price: "$2,450",
    image: "https://www.anubhavvacations.in/blog/wp-content/uploads/2024/12/famous-tourist-places-in-india.webp",
    from: "San Francisco (SFO)",
    to: "Kansai International Airport (KIX)",
    route: ["Osaka", "Kyoto Gion", "Arashiyama Bamboo Grove", "Fushimi Inari"],
  },
  {
    id: 5,
    title: "Santorini, Greece",
    type: "Private Cliffside Villas",
    category: "Beach",
    rating: 4.7,
    price: "$1,990",
    image: "https://media.easemytrip.com/media/Blog/India/637598691713888246/637598691713888246OjaZ2J.jpg",
    from: "Chicago (ORD)",
    to: "Santorini Caldera Airport (JTR)",
    route: ["Athens", "Fira", "Oia Sunset View"],
  },
  {
    id: 6,
    title: "Swiss Alps, Switzerland",
    type: "Premium Ski Lodge Experience",
    category: "Adventure",
    rating: 4.9,
    price: "$2,800",
    image: "https://www.cholantours.com/_next/image?url=https%3A%2F%2Fcdn.cholantours.com%2Fcities%2F1768916803-backwaters-allepey.webp&w=3840&q=75",
    from: "New York (JFK)",
    to: "Zurich Airport (ZRH)",
    route: ["Zurich", "Lucerne", "Interlaken", "Zermatt (Matterhorn)"],
  },
];

const CATEGORIES = ["All", "Beach", "Luxury", "Adventure", "Culture"];

export default function Destinations() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  // State to manage the currently open destination modal
  const [selectedDestination, setSelectedDestination] = useState(null);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleOpenModal = (destination) => {
    setSelectedDestination(destination);
  };

  const handleCloseModal = () => {
    setSelectedDestination(null);
  };

  // Glassmorphism design system alignment
  const glassmorphismStyle = {
    background: "rgba(255, 255, 255, 0.45)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.4)",
    boxShadow: "0 12px 36px rgba(0, 0, 0, 0.05)",
  };

  // Client-side filtering logic
  const filteredDestinations = ALL_DESTINATIONS.filter((dest) => {
    const matchesSearch =
      dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeTab === 0 || dest.category === CATEGORIES[activeTab];
    return matchesSearch && matchesCategory;
  });

  return (
    <Box
      sx={{
        background: "linear-gradient(180deg, #fbfcfd 0%, #f3f5f8 100%)",
        minHeight: "100vh",
        pt: 6,
        pb: 10,
      }}
    >
      <Container maxWidth="lg">
        {/* ================= HEADER SECTION ================= */}
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Typography variant="overline" sx={{ color: "#1976d2", fontWeight: 700, letterSpacing: 2 }}>
            TripMate Collections
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#1c2434",
              lineHeight: 1.2,
              mt: 1,
              mb: 2,
              letterSpacing: "-0.5px",
            }}
          >
            Explore the World's Finest
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b", maxWidth: "600px", mx: "auto", fontSize: "1.05rem" }}>
            Unveil ultra-luxurious, completely customizable packages curated meticulously by our seasoned itinerary experts.
          </Typography>
        </Box>

        {/* ================= SEARCH & FILTER UTILITY BAR ================= */}
        <Paper
          elevation={0}
          sx={{
            ...glassmorphismStyle,
            borderRadius: 5,
            p: 2,
            mb: 6,
          }}
        >
          <Grid container spacing={3} alignItems="center">
            {/* Live Search Input */}
            <Grid item xs={12} md={5}>
              <TextField
                fullWidth
                placeholder="Search by destination name or experience type..."
                variant="outlined"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: "#1976d2" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  bgcolor: "#fff",
                  borderRadius: 3,
                  "& fieldset": { border: "none" },
                  boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                }}
              />
            </Grid>

            {/* Categorization Navigation Tab Bar */}
            <Grid item xs={12} md={7}>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  "& .MuiTabs-indicator": { backgroundColor: "#1976d2", height: 3, borderRadius: "3px" },
                  "& .MuiTab-root": { textTransform: "none", fontWeight: 600, fontSize: "0.95rem", color: "#64748b" },
                  "& .Mui-selected": { color: "#1976d2 !important" },
                }}
              >
                {CATEGORIES.map((cat, idx) => (
                  <Tab label={cat} key={idx} />
                ))}
              </Tabs>
            </Grid>
          </Grid>
        </Paper>

        {/* ================= DYNAMIC EXPLORER CARDS GRID ================= */}
        {filteredDestinations.length > 0 ? (
          <Grid container spacing={4} >
            {filteredDestinations.map((dest) => (
              <Grid item xs={12} sm={6} md={4} key={dest.id} sx={{width:'30%'}}>
                <Card
                  onClick={() => handleOpenModal(dest)}
                  sx={{
                    borderRadius: 5,
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.03)",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                    transition: "transform 0.3s ease, boxShadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    },
                  }}
                >
                  <CardMedia component="img" height="240" image={dest.image} alt={dest.title} />
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#1c2434" }}>
                        {dest.title}
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Star sx={{ color: "#ffb300", fontSize: 18 }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: "#475569" }}>
                          {dest.rating}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography variant="body2" sx={{ color: "#64748b", mb: 2 }}>
                      {dest.type}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        pt: 1.5,
                        borderTop: "1px solid #f1f5f9",
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <LocationOn sx={{ color: "#94a3b8", fontSize: 16 }} />
                        <Typography
                          variant="caption"
                          sx={{ color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}
                        >
                          {dest.category}
                        </Typography>
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: "#1976d2" }}>
                        {dest.price}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          /* Empty State Feedback handling */
          <Box sx={{ textAlign: "center", mt: 8, py: 6, ...glassmorphismStyle, borderRadius: 5 }}>
            <Typography variant="h6" sx={{ color: "#1c2434", fontWeight: 700 }}>
              No Destinations Found
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748b", mt: 1 }}>
              Try loosening up your criteria or modifying your query.
            </Typography>
          </Box>
        )}

        {/* ================= DETAIL MODAL (DIALOG) ================= */}
        <Dialog
          open={Boolean(selectedDestination)}
          onClose={handleCloseModal}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 5, overflow: "hidden" },
          }}
        >
          {selectedDestination && (
            <>
              {/* Header Image inside Modal */}
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  height="280"
                  image={selectedDestination.image}
                  alt={selectedDestination.title}
                />
                <IconButton
                  onClick={handleCloseModal}
                  sx={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    backgroundColor: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(4px)",
                    "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.9)" },
                  }}
                >
                  <Close />
                </IconButton>
              </Box>

              {/* Package Details Content */}
              <DialogContent sx={{ p: 4 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "#1c2434", mb: 0.5 }}>
                      {selectedDestination.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#1976d2", fontWeight: 600 }}>
                      {selectedDestination.type}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, bg: "#f8fafc", p: "4px 8px", borderRadius: 2 }}>
                    <Star sx={{ color: "#ffb300", fontSize: 20 }} />
                    <Typography variant="body1" sx={{ fontWeight: 700, color: "#1c2434" }}>
                      {selectedDestination.rating}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2.5 }} />

                {/* From / To Logistics */}
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#64748b", mb: 1.5, textTransform: "uppercase" }}>
                  Flight & Destination Logistics
                </Typography>
                
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={6}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <FlightTakeoff sx={{ color: "#1976d2" }} />
                      <Box>
                        <Typography variant="caption" sx={{ color: "#94a3b8", display: "block" }}>From</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: "#334155" }}>
                          {selectedDestination.from || "Main International Airport"}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <FlightLand sx={{ color: "#2e7d32" }} />
                      <Box>
                        <Typography variant="caption" sx={{ color: "#94a3b8", display: "block" }}>To (Arrival)</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: "#334155" }}>
                          {selectedDestination.to || "Hub Location"}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                {/* Route stops / Itinerary Preview */}
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#64748b", mb: 1.5, textTransform: "uppercase" }}>
                  <Map sx={{ fontSize: 16, verticalAlign: "text-bottom", mr: 0.5 }} /> Curated Route Itinerary
                </Typography>
                
                <Box sx={{ pl: 1, borderLeft: "2px dashed #cbd5e1", ml: 1, mb: 4 }}>
                  {(selectedDestination.route || ["Day 1 Arrive", "Day 2 Explore", "Day 3 Return"]).map((stop, index) => (
                    <Box key={index} sx={{ position: "relative", mb: index === (selectedDestination.route?.length - 1 || 2) ? 0 : 2, pl: 2 }}>
                      <Box 
                        sx={{ 
                          position: "absolute", 
                          left: -13, 
                          top: 4, 
                          width: 8, 
                          height: 8, 
                          borderRadius: "50%", 
                          backgroundColor: "#1976d2",
                          border: "2px solid #fff",
                          boxShadow: "0 0 0 2px #1976d2"
                        }} 
                      />
                      <Typography variant="body2" sx={{ fontWeight: 600, color: "#334155" }}>
                        {stop}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                {/* Footer Pricing & Call To Action */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pt: 2, borderTop: "1px solid #e2e8f0" }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: "#94a3b8", display: "block" }}>Total Package Price</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "#1976d2" }}>
                      {selectedDestination.price} <Typography variant="caption" sx={{ color: "#64748b" }}>/ person</Typography>
                    </Typography>
                  </Box>
                  <Button variant="contained" size="large" sx={{ textTransform: "none", borderRadius: 3, px: 4, fontWeight: 600 }}>
                    Book Package
                  </Button>
                </Box>
              </DialogContent>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
}