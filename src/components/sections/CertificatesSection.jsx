import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Grid,
  Box,
  CardMedia,
  Button,
  Stack,
} from "@mui/material";
import { Award, ExternalLink } from "lucide-react";
import { certificates, education } from "../../data/profile";

export function CertificatesSection() {
  return (
    <Box
      component="section"
      id="certificates"
      sx={{ px: 3, py: 8, maxWidth: 1200, mx: "auto" }}
    >
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
          Education & Certificates
        </Typography>
      </Box>

      <Grid container spacing={3} justifyContent="center" mb={6}>
        {education.map(({ school, degree, period }) => (
          <Grid size={{ xs: 12, md: 6 }} key={degree}>
            <Card variant="outlined" sx={{ p: 3, height: "100%" }}>
              <Typography variant="h6" component="h3" fontWeight="bold">
                {degree}
              </Typography>
              <Typography color="text.secondary">
                {school} · {period}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={4} justifyContent="center">
        {certificates.map(({ title, issuer, date, link, image }) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={title}>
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
              <Box sx={{ position: "relative", pt: "56.25%", backgroundColor: "background.paper" }}>
                {!image && (
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "text.secondary",
                    }}
                  >
                    <Award size={56} aria-hidden="true" />
                  </Box>
                )}
                {image && (
                  <CardMedia
                    component="img"
                    loading="lazy"
                    image={image}
                    alt={title}
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      p: 2,
                      backgroundColor: "background.default",
                    }}
                  />
                )}
              </Box>

              <CardHeader
                title={
                  <Typography variant="h6" component="h3" fontWeight="bold">
                    {title}
                  </Typography>
                }
                subheader={issuer}
              />

              <CardContent sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {date}
                </Typography>
                {link && (
                  <Stack direction="row" mt="auto">
                    <Button
                      variant="contained"
                      size="small"
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      startIcon={<ExternalLink size={16} />}
                    >
                      View Certificate
                    </Button>
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
