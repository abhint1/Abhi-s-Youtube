import React from "react";
import { Stack, Box, Typography, IconButton, BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import MovieFilterRoundedIcon from "@mui/icons-material/MovieFilterRounded";
import VideoLibraryRoundedIcon from "@mui/icons-material/VideoLibraryRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import { Link, useLocation } from "react-router-dom";
import { SearchBar } from "./";

const Navbar = () => {
  const location = useLocation();
  const active = location.pathname.startsWith("/shorts") ? "/shorts" : location.pathname.startsWith("/library") ? "/library" : "/";
  return <>
    <Stack direction="row" alignItems="center" px={{ xs: 1.5, md: 3 }} py={1.2} sx={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,255,255,.94)", backdropFilter: "blur(18px)", borderBottom: "1px solid #e6eeeb", justifyContent: "space-between", gap: 1.5 }}>
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 9, color: "#183d38", minWidth: 72 }}>
        <Box component="img" src="/atube-logo.svg" alt="ATUBE" sx={{ width: 38, height: 38 }} />
        <Typography fontWeight={950} letterSpacing="-.7px" sx={{ color: "#183d38", fontSize: 21 }}>ATUBE</Typography>
      </Link>
      <Box sx={{ flex: 1, maxWidth: 620 }}><SearchBar /></Box>
      <IconButton component={Link} to="/settings" sx={{ color: "#315b55" }} aria-label="Settings"><SettingsRoundedIcon /></IconButton>
    </Stack>
    <Paper elevation={0} sx={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 30, display: { xs: "block", md: "none" }, background: "rgba(255,255,255,.97)", borderTop: "1px solid #e4ece9", paddingBottom: "env(safe-area-inset-bottom)" }}>
      <BottomNavigation showLabels value={active} sx={{ background: "transparent", "& .MuiBottomNavigationAction-root": { color: "#81938f", minWidth: 0 }, "& .Mui-selected": { color: "#176B62" } }}>
        <BottomNavigationAction component={Link} to="/" label="Home" value="/" icon={<HomeRoundedIcon />} />
        <BottomNavigationAction component={Link} to="/shorts" label="Shorts" value="/shorts" icon={<MovieFilterRoundedIcon />} />
        <BottomNavigationAction component={Link} to="/library" label="Library" value="/library" icon={<VideoLibraryRoundedIcon />} />
      </BottomNavigation>
    </Paper>
  </>;
};
export default Navbar;
