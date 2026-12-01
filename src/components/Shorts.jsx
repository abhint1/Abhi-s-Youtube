import React, { useEffect, useState } from "react";
import { Box, Button, Card, CardMedia, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { Loader } from "./";

const Shorts = () => {
  const [videos,setVideos]=useState(null);
  const [error,setError]=useState("");
  useEffect(()=>{ fetchFromAPI("search?part=snippet&q=shorts&type=video&maxResults=30").then(data=>setVideos(data.items||[])).catch(()=>{setError("Shorts discovery is unavailable right now. Check your connection and video search API.");setVideos([]);}); },[]);
  return <Box className="page-wrap">
    <Typography variant="h4" fontWeight="800" mb={1}>Shorts</Typography>
    <Typography color="text.secondary" mb={2}>Short-form video discovery · Beta</Typography>
    <Box className="notice-panel" mb={3}>Results are sourced through the configured video search provider. Search results tagged “shorts” are not guaranteed to be vertical or available in every region.</Box>
    {videos===null ? <Loader/> : error ? <Typography color="error">{error}</Typography> : <Box className="shorts-grid">{videos.filter(v=>v.id?.videoId).map(v=><Card key={v.id.videoId} className="short-card">
      <Link to={`/video/${v.id.videoId}`}><CardMedia component="img" image={v.snippet?.thumbnails?.high?.url || v.snippet?.thumbnails?.medium?.url} alt={v.snippet?.title}/></Link>
      <Box p={1.5}><Typography fontWeight="700" noWrap>{v.snippet?.title}</Typography><Typography variant="body2" color="text.secondary" noWrap>{v.snippet?.channelTitle}</Typography><Button component={Link} to={`/video/${v.id.videoId}`} size="small">Watch</Button></Box>
    </Card>)}</Box>}
  </Box>;
};
export default Shorts;
