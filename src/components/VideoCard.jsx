import React from "react";
import { Link } from "react-router-dom";
import { Typography, Card, CardContent, CardMedia, Box } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { demoThumbnailUrl, demoVideoUrl, demoVideoTitle, demoChannelUrl, demoChannelTitle } from "../utils/constants";

const VideoCard = ({ video: { id: { videoId }, snippet } }) => (
  <Card sx={{ width: { xs: "100%", sm: 340, md: 320 }, maxWidth: "100%", boxShadow: "0 5px 22px rgba(25,70,60,.07)", border: "1px solid #e6eeeb", borderRadius: 3, overflow: "hidden", bgcolor: "#fff" }}>
    <Link to={videoId ? `/video/${videoId}` : "/video/cV2gBU6hKfY"}>
      <CardMedia component="img" image={snippet?.thumbnails?.high?.url || snippet?.thumbnails?.medium?.url || demoThumbnailUrl} alt={snippet?.title || "Video thumbnail"} sx={{ width: "100%", aspectRatio: "16/9", objectFit: "cover" }} />
    </Link>
    <CardContent sx={{ bgcolor: "#fff", minHeight: 104, p: 1.6, "&:last-child": { pb: 1.6 } }}>
      <Link to={videoId ? `/video/${videoId}` : demoVideoUrl}>
        <Typography variant="subtitle1" fontWeight={800} sx={{ color: "#203b37", lineHeight: 1.35, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: 42 }}>
          {snippet?.title || demoVideoTitle}
        </Typography>
      </Link>
      <Box mt={1}>
        <Link to={snippet?.channelId ? `/channel/${snippet.channelId}` : demoChannelUrl}>
          <Typography variant="body2" sx={{ color: "#7a8d88", display: "flex", alignItems: "center", gap: .5 }}>
            {snippet?.channelTitle || demoChannelTitle}<CheckCircleIcon sx={{ fontSize: 13, color: "#168779" }} />
          </Typography>
        </Link>
      </Box>
    </CardContent>
  </Card>
);
export default VideoCard;