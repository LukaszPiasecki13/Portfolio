import React from "react";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { skillGroups } from "../data/profile";

// Full skill list, rendered in the sidebar (lg+) and in the Skills section (below lg).
export function SkillGroupList() {
  return (
    <>
      {skillGroups.map(({ title, items }) => (
        <Box key={title} sx={{ mt: 2, "&:first-of-type": { mt: 0 } }}>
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
