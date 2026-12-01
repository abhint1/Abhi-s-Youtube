import React from "react";
import { Stack, Box, Typography } from "@mui/material";
import { ChannelCard, Loader, VideoCard } from "./";

const Videos = ({ videos, direction }) => {
  if (videos === null || videos === undefined) return <Loader />;
  if (!videos.length) return <Box sx={{width:"100%",py:7,textAlign:"center"}}><Typography fontWeight={700} sx={{color:"#315b55"}}>No videos found</Typography><Typography variant="body2" sx={{color:"#718581",mt:.5}}>Try another category or search.</Typography></Box>;
  return <Stack direction={direction || "row"} flexWrap="wrap" justifyContent="flex-start" alignItems="flex-start" gap={2}>
    {videos.map((item, idx) => <Box key={item.id?.videoId || item.id?.channelId || idx}>
      {item.id?.videoId && <VideoCard video={item}/>}
      {item.id?.channelId && <ChannelCard channelDetail={item}/>}
    </Box>)}
  </Stack>;
};
export default Videos;