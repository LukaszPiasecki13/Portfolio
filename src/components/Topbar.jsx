import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Link as MuiLink,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { GitHub, LinkedIn, Mail, Menu as MenuIcon } from "@mui/icons-material";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { navItems, profile } from "../data/profile";

const linkSx = {
  color: "#cbd5e1",
  fontWeight: 500,
  "&:hover": { color: "#60a5fa" },
  transition: "color 0.2s",
};

export default function Topbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const goToSection = (sectionId) => {
    setDrawerOpen(false);
    if (location.pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "rgba(15, 23, 42, 0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(100,116,139,0.2)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            aria-label="Open navigation menu"
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { xs: "inline-flex", md: "none" }, color: "#cbd5e1" }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              fontWeight: "bold",
              textDecoration: "none",
              background: "linear-gradient(to right, #2563eb, #14b8a6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "1.5rem",
            }}
          >
            {profile.name}
          </Typography>
        </Box>

        <Box
          component="nav"
          aria-label="Main navigation"
          sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}
        >
          {navItems.filter(({ smallOnly }) => !smallOnly).map(({ label, id }) => (
            <MuiLink
              key={id}
              component="button"
              onClick={() => goToSection(id)}
              underline="none"
              sx={{ ...linkSx, background: "none", border: "none", cursor: "pointer" }}
            >
              {label}
            </MuiLink>
          ))}
          <MuiLink component={RouterLink} to="/projectapaulo" underline="none" sx={linkSx}>
            Project a Paulo
          </MuiLink>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            component="a"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            sx={{ color: "#94a3b8", "&:hover": { color: "#ffffff" } }}
          >
            <GitHub fontSize="small" />
          </IconButton>
          <IconButton
            component="a"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            sx={{ color: "#94a3b8", "&:hover": { color: "#ffffff" } }}
          >
            <LinkedIn fontSize="small" />
          </IconButton>
          <IconButton
            component="a"
            href={`mailto:${profile.email}`}
            aria-label="Email"
            sx={{ color: "#94a3b8", "&:hover": { color: "#ffffff" } }}
          >
            <Mail fontSize="small" />
          </IconButton>
        </Box>
      </Toolbar>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 240 }}>
          {navItems.map(({ label, id }) => (
            <ListItemButton key={id} onClick={() => goToSection(id)}>
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
          <ListItemButton
            component={RouterLink}
            to="/projectapaulo"
            onClick={() => setDrawerOpen(false)}
          >
            <ListItemText primary="Project a Paulo" />
          </ListItemButton>
        </List>
      </Drawer>
    </AppBar>
  );
}
