import React from "react";
import { Box, Typography, Card, CardContent, Chip, Stack } from "@mui/material";
import { experience } from "../../data/profile";

export function ExperienceSection() {
  return (
    <Box
      component="section"
      id="experience"
      sx={{ px: 3, py: 8, maxWidth: 1000, mx: "auto" }}
    >
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
          Experience
        </Typography>
      </Box>

      <Stack spacing={4}>
        {experience.map((job) => (
          <Card key={job.company} variant="outlined">
            <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
              <Box
                display="flex"
                flexDirection={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                gap={1}
                mb={2}
              >
                <Box>
                  <Typography variant="h5" component="h3" fontWeight="bold">
                    {job.company}
                  </Typography>
                  <Typography color="primary.light" fontWeight={500}>
                    {job.role}
                  </Typography>
                </Box>
                <Typography color="text.secondary">{job.period}</Typography>
              </Box>

              <Box component="ul" sx={{ pl: 2.5, m: 0, color: "text.secondary" }}>
                {job.bullets.map((bullet) => (
                  <Typography component="li" variant="body2" key={bullet} sx={{ mb: 1 }}>
                    {bullet}
                  </Typography>
                ))}
              </Box>

              <Stack direction="row" flexWrap="wrap" gap={1} mt={2}>
                {job.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" color="primary" />
                ))}
              </Stack>

            </CardContent>
          </Card>
        ))}
      </Stack>

    </Box>
  );
}
