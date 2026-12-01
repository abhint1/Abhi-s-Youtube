import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, CircularProgress, IconButton } from "@mui/material";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import BookmarkAddRoundedIcon from "@mui/icons-material/BookmarkAddRounded";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { saveVideo } from "../utils/localStore";

const Shorts = () => {
  const [videos, setVideos] = useState(null);
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState("");
  const containerRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetchFromAPI("search?part=snippet&q=popular%20youtube%20shorts%20vertical%20video&type=video&maxResults=30")
      .then(data => {
        const items = (data.items || []).filter(v => v.id?.videoId && v.snippet?.thumbnails);
        if (active) { setVideos(items); setActiveId(items[0]?.id?.videoId || ""); }
      })
      .catch(() => { if (active) { setError("Short videos couldn't load. Check your connection and try again."); setVideos([]); } });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !videos?.length) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActiveId(visible.target.dataset.videoId);
    }, { root, threshold: [0.6, 0.8] });
    root.querySelectorAll("[data-video-id]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [videos]);

  if (videos === null) return <Box minHeight="70vh" display="grid" sx={{ placeItems: "center" }}><CircularProgress sx={{ color: "#168779" }}/></Box>;
  if (error) return <Box p={4} textAlign="center"><Typography color="text.primary">{error}</Typography></Box>;

  return <Box sx={{ bgcolor: "#edf5f2", minHeight: "calc(100dvh - 76px)", display: "flex", justifyContent: "center", pb: { xs: 8, md: 2 }, px: { md: 2 } }}>
    <Box ref={containerRef} sx={{ width: "100%", maxWidth: 440, height: { xs: "calc(100dvh - 136px)", md: "calc(100dvh - 104px)" }, overflowY: "auto", scrollSnapType: "y mandatory", overscrollBehaviorY: "contain", scrollbarWidth: "none", borderRadius: { md: 4 }, "&::-webkit-scrollbar": { display: "none" } }}>
      {videos.map(video => {
        const id = video.id.videoId;
        const playing = activeId === id;
        return <Box key={id} data-video-id={id} sx={{ height: "100%", minHeight: { xs: "calc(100dvh - 136px)", md: "calc(100dvh - 104px)" }, position: "relative", scrollSnapAlign: "start", bgcolor: "#101b19", overflow: "hidden", mb: 0.5 }}>
          {playing ? <iframe
            title={video.snippet?.title || "Short video"}
            src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&controls=1&rel=0&modestbranding=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            style={{ width: "100%", height: "100%", border: 0 }}
          /> : <Box component="img" src={video.snippet?.thumbnails?.high?.url || video.snippet?.thumbnails?.medium?.url} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />}
          <Box sx={{ position: "absolute", bottom: 18, left: 16, right: 76, color: "white", pointerEvents: "none", textShadow: "0 1px 8px #000" }}>
            <Typography fontWeight={800} sx={{ color: "white" }}>{video.snippet?.channelTitle}</Typography>
            <Typography variant="body2" sx={{ color: "white" }}>{video.snippet?.title}</Typography>
            <Typography variant="caption" sx={{ color: "#e1f1ed" }}>Swipe up for next</Typography>
          </Box>
          <Box sx={{ position: "absolute", right: 12, bottom: 28, display: "grid", gap: 1 }}>
            <IconButton onClick={() => saveVideo(video, "liked")} sx={{ color: "white", bgcolor: "rgba(0,0,0,.38)" }} aria-label="Like"><FavoriteBorderRoundedIcon /></IconButton>
            <IconButton onClick={() => saveVideo(video, "watchLater")} sx={{ color: "white", bgcolor: "rgba(0,0,0,.38)" }} aria-label="Save for later"><BookmarkAddRoundedIcon /></IconButton>
          </Box>
        </Box>;
      })}
      {!videos.length && <Box p={4}><Typography color="text.primary">No short-form videos found right now.</Typography></Box>}
    </Box>
  </Box>;
};
export default Shorts;