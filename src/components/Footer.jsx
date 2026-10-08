import React from "react";
import { Box, Typography, Grid, Link, IconButton, Divider } from "@mui/material";
import { GitHub, LinkedIn, Mail } from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { navItems, profile } from "../data/profile";

const iconSx = { color: "grey.400", "&:hover": { color: "common.white" } };

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (id) => (event) => {
    event.preventDefault();
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.900",
        color: "common.white",
        py: 10,
        px: { xs: 3, sm: 6, lg: 8 },
      }}
    >
      <Box maxWidth={1200} mx="auto">
        <Grid container spacing={8}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              sx={{
                background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              {profile.name}
            </Typography>
            <Typography color="grey.400" mt={2}>
              {profile.title}. If you would like to work together or have any
              questions, please get in touch.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Quick links
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              {navItems.map(({ id, label, smallOnly }) => (
                <Link
                  key={id}
                  href={`#${id}`}
                  underline="hover"
                  color="grey.400"
                  sx={{
                    "&:hover": { color: "common.white" },
                    cursor: "pointer",
                    display: smallOnly ? { xs: "block", lg: "none" } : "block",
                  }}
                  onClick={handleNavClick(id)}
                >
                  {label}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Find me on
            </Typography>
            <Box display="flex" gap={2}>
              <IconButton
                component="a"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                sx={iconSx}
              >
                <GitHub />
              </IconButton>
              <IconButton
                component="a"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                sx={iconSx}
              >
                <LinkedIn />
              </IconButton>
              <IconButton
                component="a"
                href={`mailto:${profile.email}`}
                aria-label="Email"
                sx={iconSx}
              >
                <Mail />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "grey.800", my: 6 }} />

        <Typography color="grey.400" textAlign="center" variant="body2">
          © {new Date().getFullYear()} {profile.name}
        </Typography>
      </Box>
    </Box>
  );
}
