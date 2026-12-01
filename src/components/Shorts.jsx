import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, CircularProgress, IconButton } from "@mui/material";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import BookmarkAddRoundedIcon from "@mui/icons-material/BookmarkAddRounded";
import ReactPlayer from "react-player";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { Loader } from "./";
import { saveVideo } from "../utils/localStore";

const Shorts = () => {
  const [videos, setVideos] = useState(null);
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetchFromAPI("search?part=snippet&q=shorts%20viral%20short%20videos&type=video&maxResults=30")
      .then(data => {
        const items = (data.items || []).filter(v => v.id?.videoId);
        if (active) { setVideos(items); setActiveId(items[0]?.id?.videoId || ""); }
      })
      .catch(() => { if (active) { setError("Short videos couldn't load. Please try again."); setVideos([]); } });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !videos?.length) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActiveId(visible.target.dataset.videoId);
    }, { root, threshold: [0.55, 0.75] });
    root.querySelectorAll("[data-video-id]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [videos]);

  if (videos === null) return <Box minHeight="70vh" display="grid" sx={{ placeItems: "center" }}><Loader /></Box>;
  if (error) return <Typography p={3}>{error}</Typography>;

  return <Box sx={{ bgcolor: "#10211f", minHeight: "calc(100vh - 76px)", display: "flex", justifyContent: "center", pb: { xs: 8, md: 2 } }}>
    <Box ref={containerRef} sx={{ width: "100%", maxWidth: 480, height: { xs: "calc(100dvh - 136px)", md: "calc(100vh - 92px)" }, overflowY: "auto", scrollSnapType: "y mandatory", overscrollBehaviorY: "contain", scrollbarWidth: "none" }}>
      {videos.map((video, index) => {
        const id = video.id.videoId;
        const playing = activeId === id;
        return <Box key={id} data-video-id={id} sx={{ height: "100%", minHeight: { xs: "calc(100dvh - 136px)", md: "calc(100vh - 92px)" }, position: "relative", scrollSnapAlign: "start", bgcolor: "#07110f", overflow: "hidden", mb: 0.5 }}>
          <ReactPlayer url={`https://www.youtube.com/shorts/${id}`} playing={playing} muted={!playing} controls width="100%" height="100%" playsinline config={{ youtube: { playerVars: { modestbranding: 1, rel: 0 } } }} />
          <Box sx={{ position: "absolute", bottom: 18, left: 16, right: 72, color: "white", pointerEvents: "none", textShadow: "0 1px 8px #000" }}>
            <Typography fontWeight={800} sx={{ color: "white" }}>{video.snippet?.channelTitle}</Typography>
            <Typography variant="body2" sx={{ color: "white" }}>{video.snippet?.title}</Typography>
            <Typography variant="caption" sx={{ color: "#dce9e6" }}>Swipe up for next</Typography>
          </Box>
          <StackActions video={video} />
        </Box>;
      })}
      {!videos.length && <Typography color="white" p={4}>No short videos found right now.</Typography>}
    </Box>
  </Box>;
};

const StackActions = ({ video }) => (
  <Box sx={{ position: "absolute", right: 12, bottom: 28, display: "grid", gap: 1 }}>
    <IconButton onClick={() => saveVideo(video, "liked")} sx={{ color: "white", bgcolor: "rgba(0,0,0,.35)" }}><FavoriteBorderRoundedIcon /></IconButton>
    <IconButton onClick={() => saveVideo(video, "watchLater")} sx={{ color: "white", bgcolor: "rgba(0,0,0,.35)" }}><BookmarkAddRoundedIcon /></IconButton>
  </Box>
);
export default Shorts;
