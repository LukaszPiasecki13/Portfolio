import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { SkillGroupList } from "../SkillGroupList";

// Shown only below the lg breakpoint, where the sidebar (which holds the skills) is hidden.
export function SkillsSection() {
  return (
    <Box
      component="section"
      id="skills"
      sx={{ display: { xs: "block", lg: "none" }, px: 3, py: 8, maxWidth: 800, mx: "auto" }}
    >
      <Box textAlign="center" mb={4}>
        <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
          Skills
        </Typography>
      </Box>
      <Card variant="outlined">
        <CardContent>
          <SkillGroupList />
        </CardContent>
      </Card>
    </Box>
  );
}
