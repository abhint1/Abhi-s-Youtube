import { useState, useEffect } from "react";
import { Typography, Box } from "@mui/material";
import { useParams } from "react-router-dom";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { Videos } from "./";

const SearchFeed = () => {
  const [videos, setVideos] = useState(null);
  const { searchTerm } = useParams();
  useEffect(() => {
    let active = true;
    fetchFromAPI(`search?part=snippet&q=${encodeURIComponent(searchTerm)}&type=video&maxResults=30`)
      .then(data => { if (active) setVideos(data.items || []); })
      .catch(() => { if (active) setVideos([]); });
    return () => { active = false; };
  }, [searchTerm]);
  return <Box p={{xs:1.5,md:3}} minHeight="95vh" sx={{maxWidth:1440,mx:"auto"}}>
    <Typography variant="h5" fontWeight={850} sx={{color:"#183d38"}} mb={3}>
      Results for “{decodeURIComponent(searchTerm)}”
    </Typography>
    <Videos videos={videos}/>
  </Box>;
};
export default SearchFeed;