import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import { Message, Download, KeyboardArrowDown } from "@mui/icons-material";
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
          mb={8}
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

        <Box
          component="button"
          type="button"
          aria-label="Scroll to About section"
          sx={{
            animation: "bounce 2s infinite",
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
