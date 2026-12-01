import React, { useEffect, useMemo, useState } from "react";
import { Box, Stack, Typography, Button, CircularProgress } from "@mui/material";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { Videos, Sidebar } from "./";
import { categories } from "../utils/constants";

const Feed = () => {
  const [selectedCategory, setSelectedCategory] = useState("For you");
  const [videos, setVideos] = useState(null);
  const [place, setPlace] = useState("");
  const [locationState, setLocationState] = useState("idle");
  const selected = useMemo(() => categories.find(c => c.name === selectedCategory) || categories[0], [selectedCategory]);

  const detectLocation = () => {
    if (!navigator.geolocation) { setLocationState("unavailable"); return; }
    setLocationState("loading");
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`);
        const data = await response.json();
        const address = data.address || {};
        const city = address.city || address.town || address.suburb || address.county || address.state_district || address.state;
        setPlace(city || "");
        setLocationState(city ? "ready" : "unavailable");
      } catch { setLocationState("unavailable"); }
    }, () => setLocationState("denied"), { enableHighAccuracy: false, timeout: 10000, maximumAge: 3600000 });
  };

  useEffect(() => { detectLocation(); }, []);

  useEffect(() => {
    let active = true;
    setVideos(null);
    const localQuery = selectedCategory === "For you" && place
      ? `popular videos in ${place} India`
      : selected.query;
    fetchFromAPI(`search?part=snippet&q=${encodeURIComponent(localQuery)}&type=video&maxResults=30`)
      .then(data => { if (active) setVideos(data.items || []); })
      .catch(() => { if (active) setVideos([]); });
    return () => { active = false; };
  }, [selected, selectedCategory, place]);

  return <Box sx={{ maxWidth: 1440, mx: "auto", pb: 10 }}>
    <Sidebar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
    <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ sm: "center" }} justifyContent="space-between" px={{ xs: 2, md: 3 }} pt={2} pb={1} gap={1}>
      <Box>
        <Typography variant="h5" fontWeight={850} sx={{ color: "#183d38", letterSpacing: "-.6px" }}>
          {selectedCategory === "For you" && place ? `Around ${place}` : selectedCategory}
        </Typography>
        <Typography variant="body2" sx={{ color: "#718581" }}>
          {place ? `Discover videos popular around ${place}` : "Fresh videos picked for your day"}
        </Typography>
      </Box>
      <Button onClick={detectLocation} disabled={locationState === "loading"} startIcon={locationState === "loading" ? <CircularProgress size={16}/> : <LocationOnRoundedIcon/>} sx={{ alignSelf: { xs: "flex-start", sm: "center" }, color: "#176B62", fontWeight: 750, textTransform: "none", borderRadius: 3, bgcolor: "#e6f1ee", px: 2 }}>
        {locationState === "loading" ? "Finding location…" : place || "Use my location"}
      </Button>
    </Stack>
    {locationState === "denied" && <Typography px={3} variant="caption" color="text.secondary">Allow location access to see locally relevant videos. You can still explore popular videos without it.</Typography>}
    <Box px={{ xs: 1.5, md: 3 }} pt={1}><Videos videos={videos} /></Box>
  </Box>;
};
export default Feed;