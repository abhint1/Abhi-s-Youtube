import React, { useEffect, useState } from "react";
import { Box, Button, Card, CardMedia, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { readLocalData, removeSavedVideo } from "../utils/localStore";

const Library = () => {
  const [data, setData] = useState(readLocalData());
  const [tab, setTab] = useState("watchLater");
  useEffect(() => {
    const refresh = () => setData(readLocalData());
    window.addEventListener("abhi-local-data", refresh);
    window.addEventListener("storage", refresh);
    return () => { window.removeEventListener("abhi-local-data", refresh); window.removeEventListener("storage", refresh); };
  }, []);
  const items = data[tab] || [];
  return <Box className="page-wrap">
    <Typography variant="h4" fontWeight="800" mb={1}>Your library</Typography>
    <Typography color="text.secondary" mb={3}>Saved on this device. No account required.</Typography>
    <Stack direction="row" gap={1} flexWrap="wrap" mb={3}>
      {[["watchLater","Watch later"],["liked","Liked"],["history","History"],["queue","Queue"]].map(([key,label]) => <Button key={key} variant={tab===key?"contained":"outlined"} onClick={()=>setTab(key)}>{label}</Button>)}
    </Stack>
    {items.length === 0 ? <Box className="empty-state"><Typography variant="h6">Nothing here yet</Typography><Typography color="text.secondary">Save videos while browsing and they will appear here.</Typography></Box> :
      <Box className="library-grid">{items.map(item => <Card key={item.id} className="library-card">
        <Link to={`/video/${item.id}`}><CardMedia component="img" image={item.thumbnail || "https://i.ibb.co/G2L2Gwp/API-Course.png"} alt={item.title}/></Link>
        <Box p={1.5}><Typography fontWeight="700" noWrap>{item.title}</Typography><Typography color="text.secondary" variant="body2" noWrap>{item.channelTitle}</Typography>
          {tab !== "history" && <Button size="small" color="inherit" onClick={()=>{removeSavedVideo(tab,item.id);setData(readLocalData());}}>Remove</Button>}
        </Box>
      </Card>)}</Box>}
  </Box>;
};
export default Library;
