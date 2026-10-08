import React from "react";
import { Typography, Box } from "@mui/material";

export function AboutSection() {
  return (
    <Box
      component="section"
      id="about"
      sx={{ px: 3, py: 8, maxWidth: 800, mx: "auto", textAlign: "center" }}
    >
      <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
        About me
      </Typography>
      <Typography
        variant="h6"
        component="p"
        color="text.secondary"
        lineHeight={1.6}
        sx={{ fontWeight: 400 }}
      >
        I combine hands-on development with technical ownership, solution design and
        business analysis, working closely with Product Owners, business teams and
        clients. Outside of work I coordinate volunteers at Projekt a Paulo, supporting
        elderly people.
      </Typography>
    </Box>
  );
}
