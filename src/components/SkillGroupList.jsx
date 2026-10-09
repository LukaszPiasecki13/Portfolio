import React from "react";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { primarySkills, skillGroups } from "../data/profile";

// Full skill list, rendered in the sidebar (lg+) and in the Skills section (below lg).
export function SkillGroupList() {
  return (
    <>
      <Box>
        <Typography variant="body2" fontWeight="bold" gutterBottom>
          Core stack
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {primarySkills.map((item) => (
            <Chip key={item} label={item} color="primary" size="small" />
          ))}
        </Stack>
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 3 }}>
        Also worked with
      </Typography>
      {skillGroups.map(({ title, items }) => (
        <Box key={title} sx={{ mt: 2 }}>
          <Typography variant="body2" fontWeight="bold" gutterBottom>
            {title}
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {items.map((item) => (
              <Chip key={item} label={item} variant="outlined" size="small" />
            ))}
          </Stack>
        </Box>
      ))}
    </>
  );
}
