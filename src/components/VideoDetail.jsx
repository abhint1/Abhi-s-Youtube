import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactPlayer from "react-player";
import { Typography, Box, Stack, Button } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BookmarkAddRoundedIcon from "@mui/icons-material/BookmarkAddRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import PictureInPictureAltRoundedIcon from "@mui/icons-material/PictureInPictureAltRounded";
import { Snackbar, Alert } from "@mui/material";
import { enterPictureInPicture, isNativeAndroid } from "../utils/nativePlayer";
import { Videos, Loader } from "./";
import { fetchFromAPI } from "../utils/fetchFromAPI";
import { addToQueue, recordWatch, saveVideo } from "../utils/localStore";

const VideoDetail = () => {
  const [videoDetail, setVideoDetail] = useState(null);
  const [videos, setVideos] = useState(null);
  const [playerMessage, setPlayerMessage] = useState("");
  const { id } = useParams();
  useEffect(() => {
    let active = true;
    fetchFromAPI(`videos?part=snippet,statistics&id=${id}`).then(data => {
      if (active) { const video=data.items?.[0];setVideoDetail(video||null);if(video)recordWatch(video); }
    }).catch(()=>{if(active)setVideoDetail(null);});
    fetchFromAPI(`search?part=snippet&relatedToVideoId=${id}&type=video`).then(data=>{if(active)setVideos(data.items||[]);}).catch(()=>{if(active)setVideos([]);});
    return ()=>{active=false;};
  },[id]);
  if(!videoDetail?.snippet)return <Loader/>;
  const {snippet:{title,channelId,channelTitle},statistics={}}=videoDetail;
  const views=Number(statistics.viewCount||0).toLocaleString();
  const likes=Number(statistics.likeCount||0).toLocaleString();
  const saveCurrent=list=>saveVideo({id,snippet:videoDetail.snippet},list);
  return <Box minHeight="95vh" sx={{color:"#203b37",maxWidth:1440,mx:"auto",px:{xs:0,md:2},pb:8}}>
    <Stack direction={{xs:"column",md:"row"}} gap={2} alignItems="flex-start">
      <Box flex={1} minWidth={0}>
        <Box sx={{position:"sticky",top:{xs:0,md:72},zIndex:10,width:"100%",bgcolor:"#f5f8f7",pt:{xs:0,md:1}}}>
          <Box sx={{overflow:"hidden",borderRadius:{xs:0,md:3},bgcolor:"#0d1715",aspectRatio:"16/9",boxShadow:"0 5px 24px rgba(15,50,43,.12)"}}>
            <ReactPlayer url={`https://www.youtube.com/watch?v=${id}`} controls width="100%" height="100%" playing={false} playsinline config={{youtube:{playerVars:{rel:0,modestbranding:1,playsinline:1}}}}/>
          </Box>
        </Box>
        <Box>
          <Typography variant="h5" fontWeight={850} p={2} sx={{color:"#183d38"}}>{title}</Typography>
          <Stack direction={{xs:"column",sm:"row"}} justifyContent="space-between" alignItems={{sm:"center"}} gap={1} px={2} py={1}>
            <Link to={`/channel/${channelId}`}><Typography sx={{color:"#315b55"}} fontWeight="800">{channelTitle}<CheckCircleIcon sx={{fontSize:12,color:"#168779",ml:"5px"}}/></Typography></Link>
            <Typography variant="body2" sx={{color:"#718581"}}>{views} views · {likes} likes</Typography>
          </Stack>
          <Stack direction="row" flexWrap="wrap" gap={1} px={2} pb={2}>
            <Button size="small" variant="outlined" startIcon={<BookmarkAddRoundedIcon/>} onClick={()=>saveCurrent("watchLater")}>Watch later</Button>
            <Button size="small" variant="outlined" startIcon={<FavoriteRoundedIcon/>} onClick={()=>saveCurrent("liked")}>Like</Button>
            <Button size="small" variant="outlined" startIcon={<PlaylistAddRoundedIcon/>} onClick={()=>addToQueue({id,snippet:videoDetail.snippet})}>Add to queue</Button>
            {isNativeAndroid() && <Button size="small" variant="contained" color="success" startIcon={<PictureInPictureAltRoundedIcon/>} onClick={()=>enterPictureInPicture().catch(error=>setPlayerMessage(error.message||"Picture-in-Picture could not be started."))}>Picture in picture</Button>}
          </Stack>
        </Box>
      </Box>
      <Box px={2} py={{md:1,xs:2}} sx={{maxWidth:{md:370},width:{xs:"100%",md:370}}}><Typography fontWeight={800} mb={1} sx={{color:"#183d38"}}>Up next</Typography><Videos videos={videos} direction="column"/></Box>
    </Stack>
    <Snackbar open={Boolean(playerMessage)} autoHideDuration={4500} onClose={()=>setPlayerMessage("")}><Alert severity="info" onClose={()=>setPlayerMessage("")}>{playerMessage}</Alert></Snackbar>
  </Box>;
};
export default VideoDetail;