import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import { Message, Download, KeyboardArrowDown, GitHub, LinkedIn } from "@mui/icons-material";
import { profile, stats } from "../../data/profile";

export function HelloSection() {
  return (
    <Box
      component="section"
      id="home"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 3,
        textAlign: "center",
      }}
    >
      <Box maxWidth={896}>
        <Box mb={6}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "3rem", md: "4.5rem" },
              background: "linear-gradient(90deg, #2563eb, #0D9488, #059669)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 2,
            }}
          >
            Hi, I'm {profile.firstName}
          </Typography>
          <Typography
            variant="overline"
            component="p"
            sx={{ color: "success.light", letterSpacing: 1.5, mb: 1 }}
          >
            ● {profile.availability}
          </Typography>
          <Typography
            variant="h5"
            component="p"
            fontWeight={600}
            sx={{ mb: 2 }}
          >
            {profile.title}
          </Typography>
          <Typography
            variant="h6"
            component="p"
            maxWidth={800}
            mx="auto"
            sx={{ mb: 2, lineHeight: 1.5, fontWeight: 500 }}
          >
            {profile.headline}
          </Typography>
          <Typography
            variant="h6"
            component="p"
            maxWidth={800}
            mx="auto"
            color="text.secondary"
            sx={{ mb: 4, lineHeight: 1.6, fontWeight: 400 }}
          >
            {profile.summary}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 2, sm: 6 }}
          justifyContent="center"
          mb={6}
        >
          {stats.map(({ value, label }) => (
            <Box key={label}>
              <Typography variant="h4" component="p" fontWeight="bold" color="primary.light">
                {value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {label}
              </Typography>
            </Box>
          ))}
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          justifyContent="center"
          mb={3}
        >
          <Button
            variant="contained"
            href="#contact"
            size="large"
            startIcon={<Message />}
            sx={{ px: 5, py: 2, fontSize: "1.125rem" }}
          >
            Get In Touch
          </Button>
          <Button
            variant="outlined"
            size="large"
            component="a"
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<Download />}
            sx={{ px: 5, py: 2, fontSize: "1.125rem" }}
          >
            Download CV
          </Button>
        </Stack>

        <Stack direction="row" spacing={2} justifyContent="center" mb={5}>
          <Button
            component="a"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<GitHub />}
            color="inherit"
          >
            GitHub
          </Button>
          <Button
            component="a"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<LinkedIn />}
            color="inherit"
          >
            LinkedIn
          </Button>
        </Stack>

        <Box
          component="button"
          type="button"
          aria-label="Scroll to About section"
          sx={{
            animation: "bounce 2s infinite",
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
            display: "flex",
            justifyContent: "center",
            cursor: "pointer",
            background: "none",
            border: "none",
            mx: "auto",
            "@keyframes bounce": {
              "0%, 100%": { transform: "translateY(0)" },
              "50%": { transform: "translateY(10px)" },
            },
          }}
          onClick={() => {
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <KeyboardArrowDown sx={{ fontSize: 36, color: "text.secondary" }} />
        </Box>
      </Box>
    </Box>
  );
}
