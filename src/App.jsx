import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link as RouterLink } from "react-router-dom";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
const ProjectAPaulo = lazy(() => import("./pages/ProjectAPaulo"));
import Footer from "./components/Footer";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Box, Typography, Link } from "@mui/material";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Analytics } from '@vercel/analytics/react';

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },
    text: {
      primary: "#f1f5f9",
      secondary: "#94a3b8",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: { "section[id]": { scrollMarginTop: "80px" } },
    },
  },
  typography: {
    fontFamily: `'Inter', 'Roboto', sans-serif`,
  },
});

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


export default function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <BrowserRouter>
       <ScrollToTop />
        <Box
          sx={{
            minHeight: "100vh",
            background: "linear-gradient(to bottom right, #0f172a, #1e293b)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Topbar />
          <Box sx={{ display: "flex", flexGrow: 1 }}>
            <Sidebar />
            <Box component="main" sx={{ flexGrow: 1, p: 3, mt: "64px" }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/projectapaulo"
                  element={
                    <Suspense fallback={null}>
                      <ProjectAPaulo />
                    </Suspense>
                  }
                />
                <Route
                  path="*"
                  element={
                    <Box sx={{ textAlign: "center", py: 12 }}>
                      <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
                        Page not found
                      </Typography>
                      <Link component={RouterLink} to="/">
                        Back to home
                      </Link>
                    </Box>
                  }
                />
              </Routes>
            </Box>
          </Box>
          <Footer />
        </Box>
      </BrowserRouter>
      <Analytics />
    </ThemeProvider>
    
  );
}
