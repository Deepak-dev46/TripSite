import { Box, Container, Typography } from '@mui/material'
import React from 'react'

const Footer = () => {
  return (
   <Box
        sx={{
          bgcolor: "#0f172a",
          color: "#fff",
          py: 5,
        }}
      >
        <Container>
          <Typography variant="h6">
            TripMate
          </Typography>

          <Typography mt={1}>
            Explore the world with confidence.
          </Typography>

          <Typography
            mt={3}
            color="gray"
          >
            © 2026 TripMate. All Rights Reserved.
          </Typography>
        </Container>
      </Box>
  )
}

export default Footer
