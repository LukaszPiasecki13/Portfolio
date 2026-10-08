import React from "react";
import { Box, Avatar, Typography, Card, CardContent, Stack } from "@mui/material";
import { MapPin, Briefcase } from "lucide-react";
import { profile } from "../data/profile";
import { SkillGroupList } from "./SkillGroupList";

export default function Sidebar() {
  return (
    <Box
      component="aside"
      sx={{
        display: { xs: "none", lg: "block" },
        width: 320,
        p: 3,
        position: "sticky",
        top: 65,
        height: "calc(100vh - 96px)",
        overflowY: "auto",
      }}
    >
      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ textAlign: "center" }}>
          <Avatar
            src={profile.photoUrl}
            alt={profile.name}
            sx={{ width: 96, height: 96, mx: "auto", mb: 2 }}
          />
          <Typography variant="h6" component="h2" gutterBottom fontWeight="bold">
            {profile.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {profile.title}
          </Typography>

          <Stack spacing={1} alignItems="center" color="text.secondary" sx={{ mt: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <MapPin size={18} />
              <Typography variant="body2">{profile.location}</Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Briefcase size={18} />
              <Typography variant="body2">{profile.currentCompany}</Typography>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="subtitle1" component="h2" fontWeight="bold" gutterBottom>
            Skills
          </Typography>
          <SkillGroupList />
        </CardContent>
      </Card>
    </Box>
  );
}
