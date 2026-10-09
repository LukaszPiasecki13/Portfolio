import React, { lazy, Suspense, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Grid,
  Chip,
  Button,
  Box,
  Stack,
  Link,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import {
  Droplets,
  ExternalLink,
  Github,
  HeartHandshake,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { projects } from "../../data/profile";
const DebugReportingApp = lazy(() =>
  import("../ProjectExtendedPopUp/DebugReportingApp").then((m) => ({ default: m.DebugReportingApp })),
);

const projectIcons = {
  droplets: Droplets,
  "trending-up": TrendingUp,
  "heart-handshake": HeartHandshake,
  terminal: Terminal,
};

export function ProjectsSection() {
  const [debugOpen, setDebugOpen] = useState(false);

  return (
    <Box
      component="section"
      id="projects"
      sx={{ px: 3, py: 8, maxWidth: 1200, mx: "auto" }}
    >
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
          Projects
        </Typography>
        <Typography variant="h6" component="p" color="text.secondary" maxWidth={700} mx="auto">
          Systems I architected and delivered, with the decisions behind them.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {projects.map((project) => {
          const Icon = projectIcons[project.icon];
          return (
          <Grid size={{ xs: 12, md: 6 }} key={project.id}>
            <Card
              variant="outlined"
              sx={{
                overflow: "hidden",
                transition: "box-shadow 0.3s",
                "&:hover": { boxShadow: 6 },
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box
                sx={{
                  height: 140,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#93c5fd",
                  background:
                    project.imageBg ??
                    "linear-gradient(135deg, rgba(37,99,235,0.35), rgba(13,148,136,0.25))",
                  borderBottom: "1px solid rgba(100,116,139,0.25)",
                }}
              >
                {project.image ? (
                  <Box
                    component="img"
                    loading="lazy"
                    src={project.image}
                    alt={project.title}
                    sx={{ height: "100%", width: "100%", objectFit: "contain", p: 2 }}
                  />
                ) : (
                  <Icon size={44} aria-hidden="true" />
                )}
              </Box>

              <CardHeader
                title={
                  <Typography variant="h6" component="h3" fontWeight="bold">
                    {project.title}
                  </Typography>
                }
                subheader={project.role}
              />

              <CardContent sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {project.description}
                </Typography>

                <Box component="ul" sx={{ pl: 2.5, m: 0, mb: 2, color: "text.secondary" }}>
                  {project.highlights.map((highlight) => (
                    <Typography component="li" variant="body2" key={highlight} sx={{ mb: 1 }}>
                      {highlight}
                    </Typography>
                  ))}
                </Box>

                {project.popup === "debug-reporting" && (
                  <Box mb={2}>
                    <Link component="button" variant="body2" onClick={() => setDebugOpen(true)}>
                      Read more...
                    </Link>
                  </Box>
                )}

                {project.note && (
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
                    {project.note}
                  </Typography>
                )}

                <Stack
                  direction="row"
                  flexWrap="wrap"
                  gap={1}
                  mb={2}
                  mt="auto"
                >
                  {project.technologies.map((tech) => (
                    <Chip key={tech} label={tech} size="small" color="primary" />
                  ))}
                </Stack>

                <Stack direction="row" spacing={2} flexWrap="wrap" rowGap={1}>
                  {project.internalUrl && (
                    <Button
                      variant="contained"
                      size="small"
                      component={RouterLink}
                      to={project.internalUrl}
                      startIcon={<ExternalLink size={16} />}
                    >
                      {project.internalLabel}
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      variant="outlined"
                      size="small"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<Github size={16} />}
                    >
                      Code
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          );
        })}
      </Grid>

      {debugOpen && (
        <Suspense fallback={null}>
          <DebugReportingApp open={debugOpen} onClose={() => setDebugOpen(false)} />
        </Suspense>
      )}
    </Box>
  );
}
