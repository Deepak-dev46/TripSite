import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Button,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Paper,
} from "@mui/material";
import {
  LocationOn,
  CalendarToday,
  People,
  ArrowBackIosNew,
  ArrowForwardIos,
  Search,
  Star,
} from "@mui/icons-material";

// Premium Sponsored Ads Carousel Mock Data
const AD_SLIDES = [
  {
    id: 1,
    title: "Escape to Santorini, Greece",
    description:
      "Book luxury private villas now and unlock exclusive complimentary yacht tours.",
    image:
      "https://blog-content.ixigo.com/wp-content/uploads/2019/10/Cherrapunji.jpg",
    tag: "PROMO AD",
  },
  {
    id: 2,
    title: "Experience Autumn in Kyoto",
    description:
      "Immerse yourself in heritage luxury packages with expert local curators.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_uHzjQ6Vd6nZwV7IvUslqxH0z_skzzj_EWY05CbAwoe6XDJ3lwcoQa24&s=10",
    tag: "SPONSORED",
  },
  {
    id: 3,
    title: "Swiss Alpine Wonders",
    description:
      "Premium ski passes & five-star lodge bookings are now officially open for registration.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5tOBvClqGU5NihEbq7NhNLekh4Fyj47Pxxnk7pECbOcj1sDzSWnLtNPMX&s=10",
    tag: "EXCLUSIVE AD",
  },
];

// Curated Trending Destinations
const FEATURED_DESTINATIONS = [
  {
    title: "Amalfi Coast, Italy",
    type: "All-Inclusive Resort Packages",
    rating: 4.9,
    price: "latex 1,850",
    image:
      "https://www.cholantours.com/_next/image?url=https%3A%2F%2Fcdn.cholantours.com%2Fcities%2F1768916803-backwaters-allepey.webp&w=3840&q=75",
  },
  {
    title: "Bora Bora, French Polynesia",
    type: "Overwater Luxury Bungalows",
    rating: 5.0,
    price: "3,200",
    image:
      "https://www.cholantours.com/_next/image?url=https%3A%2F%2Fcdn.cholantours.com%2Fcities%2F1768916803-backwaters-allepey.webp&w=3840&q=75",
  },
  {
    title: "Reykjavík, Iceland",
    type: "Northern Lights & Spa Expeditions",
    rating: 4.8,
    price: "$2,100",
    image:
      "https://www.cholantours.com/_next/image?url=https%3A%2F%2Fcdn.cholantours.com%2Fcities%2F1768916803-backwaters-allepey.webp&w=3840&q=75",
  },
];

export default function HomepageBody() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Smooth Auto-Play for Ads Carousel
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev === AD_SLIDES.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev === AD_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? AD_SLIDES.length - 1 : prev - 1));
  };

  // Professional Minimal Glassmorphism Style
  const glassmorphismStyle = {
    background: "rgba(255, 255, 255, 0.45)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.4)",
    boxShadow: "0 12px 36px rgba(0, 0, 0, 0.05)",
  };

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
        {/* ================= HERO & AD CAROUSEL SECTION ================= /}
<Grid container spacing={6} alignItems="center">
{/ Eloquent Copywriting */}
        <Grid item xs={12} md={5}>
          <Typography
            variant="overline"
            sx={{ color: "#1976d2", fontWeight: 700, letterSpacing: 2 }}
          >
            Welcome to TripMate
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: "#1c2434",
              lineHeight: 1.2,
              mt: 1,
              mb: 3,
              letterSpacing: "-0.5px",
            }}
          >
            Crafting Memories, <br />
            One Journey at a Time
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#64748b", lineHeight: 1.7, fontSize: "1.05rem" }}
          >
            Explore flawlessly integrated premium bookings, boutique hospitality
            networks, and completely bespoke travel schedules. Where elegance
            matches exploration.
          </Typography>
        </Grid>

        {/* Premium Sponsored Carousel Card */}
        <Grid item xs={12} md={7}>
          <Box
            sx={{
              position: "relative",
              borderRadius: 5,
              overflow: "hidden",
              boxShadow: "0 20px 45px rgba(0,0,0,0.08)",
            }}
          >
            <CardMedia
              component="img"
              height="360"
              image={AD_SLIDES[currentSlide].image}
              alt={AD_SLIDES[currentSlide].title}
              sx={{ transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)" }}
            />

            {/* Ad Label Tag */}
            <Box
              sx={{
                position: "absolute",
                top: 20,
                left: 20,
                bgcolor: "rgba(28, 36, 52, 0.75)",
                color: "#fff",
                px: 1.5,
                py: 0.5,
                borderRadius: "6px",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: 1,
                backdropFilter: "blur(4px)",
              }}
            >
              {AD_SLIDES[currentSlide].tag}
            </Box>

            {/* Dynamic Glassmorphism Ads Content Strip */}
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                p: 3.5,
                ...glassmorphismStyle,
                background: "rgba(255, 255, 255, 0.65)",
                borderBottom: "none",
                borderLeft: "none",
                borderRight: "none",
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#1c2434", mb: 0.5 }}
              >
                {AD_SLIDES[currentSlide].title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#475569", fontWeight: 500, maxWidth: "85%" }}
              >
                {AD_SLIDES[currentSlide].description}
              </Typography>
            </Box>

            {/* Carousel UI Controls */}
            <IconButton
              onClick={handlePrevSlide}
              sx={{
                position: "absolute",
                top: "42%",
                left: 12,
                color: "#222",
                bgcolor: "rgba(255,255,255,0.7)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
              }}
            >
              <ArrowBackIosNew fontSize="small" />
            </IconButton>
            <IconButton
              onClick={handleNextSlide}
              sx={{
                position: "absolute",
                top: "42%",
                right: 12,
                color: "#222",
                bgcolor: "rgba(255,255,255,0.7)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
              }}
            >
              <ArrowForwardIos fontSize="small" />
            </IconButton>
          </Box>
        </Grid>
        {/* </Grid> */}

        {/* ================= GLASSMORPHISM SEARCH WIDGET ================= */}
        <Paper
          elevation={0}
          sx={{
            ...glassmorphismStyle,
            borderRadius: 5,
            p: 3,
            mt: 8,
            mb: 10,
          }}
        >
          <Grid container spacing={2.5} alignItems="center">
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Destination"
                placeholder="Where would you love to go?"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn sx={{ color: "#1976d2" }} />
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
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Timeline"
                placeholder="Choose Dates"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarToday sx={{ color: "#1976d2" }} />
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
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                label="Travelers"
                placeholder="Guests"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <People sx={{ color: "#1976d2" }} />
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
            <Grid item xs={12} sm={2}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={<Search />}
                sx={{
                  height: "56px",
                  backgroundColor: "#1976d2",
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "1rem",
                  boxShadow: "none",
                  "&:hover": { backgroundColor: "#115293", boxShadow: "none" },
                }}
              >
                Search
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* ================= TRENDING ESCAPES EXPLORER ================= */}
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              mb: 4,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: "#1c2434",
                  letterSpacing: "-0.5px",
                }}
              >
                Curated Escapes
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                Trending locations vetted by TripMate premium travel designers.
              </Typography>
            </Box>
            <Button
              color="primary"
              sx={{ fontWeight: 600, textTransform: "none" }}
            >
              Explore All Destinations
            </Button>
          </Box>

          <Grid container spacing={4}>
            {FEATURED_DESTINATIONS.map((dest, index) => (
              <Grid item xs={12} sm={6} md={4} key={index} sx={{width:'31%'}}>
                <Card
                  sx={{
                    borderRadius: 5,
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.03)",
                    backgroundColor: "#fff",
                    transition: "transform 0.3s ease, boxShadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="240"
                    image={dest.image}
                    alt={dest.title}
                  />
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 1,
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 700, color: "#1c2434" }}
                      >
                        {dest.title}
                      </Typography>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <Star sx={{ color: "#ffb300", fontSize: 18 }} />
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 600, color: "#475569" }}
                        >
                          {dest.rating}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{ color: "#64748b", mb: 2 }}
                    >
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
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#94a3b8",
                          fontWeight: 500,
                          textTransform: "uppercase",
                          letterSpacing: 0.5,
                        }}
                      >
                        Starting From
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, color: "#1976d2" }}
                      >
                        {dest.price}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
