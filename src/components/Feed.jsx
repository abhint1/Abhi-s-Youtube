import React, { useEffect, useMemo, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { Videos, Sidebar } from "./";
import { categories } from "../utils/constants";
import { readLocalData } from "../utils/localStore";

const Feed = () => {
  const [selectedCategory, setSelectedCategory] = useState("For you");
  const [videos, setVideos] = useState(null);
  const [place, setPlace] = useState(readLocalData().preferences.location || "");
  const selected = useMemo(() => categories.find(c => c.name === selectedCategory) || categories[0], [selectedCategory]);

  useEffect(() => {
    const refresh = () => setPlace(readLocalData().preferences.location || "");
    window.addEventListener("abhi-local-data", refresh);
    return () => window.removeEventListener("abhi-local-data", refresh);
  }, []);

  useEffect(() => {
    let active = true;
    setVideos(null);
    const localQuery = selectedCategory === "For you" && place ? `popular videos in ${place} India` : selected.query;
    fetchFromAPI(`search?part=snippet&q=${encodeURIComponent(localQuery)}&type=video&maxResults=30`)
      .then(data => { if (active) setVideos(data.items || []); })
      .catch(() => { if (active) setVideos([]); });
    return () => { active = false; };
  }, [selected, selectedCategory, place]);

  return <Box sx={{maxWidth:1440,mx:"auto",pb:10}}>
    <Sidebar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
    <Stack px={{xs:2,md:3}} pt={2} pb={1} gap={.4}>
      <Typography variant="h5" fontWeight={850} sx={{color:"#183d38",letterSpacing:"-.6px"}}>
        {selectedCategory === "For you" && place ? `Around ${place}` : selectedCategory}
      </Typography>
      <Typography variant="body2" sx={{color:"#718581"}}>
        {selectedCategory === "For you" && place ? `Popular videos around ${place}` : "Fresh videos picked for your day"}
      </Typography>
    </Stack>
    <Box px={{xs:1.5,md:3}} pt={1}><Videos videos={videos}/></Box>
  </Box>;
};
export default Feed;