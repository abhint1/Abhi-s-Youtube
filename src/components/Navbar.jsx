import React from "react";
import { Stack, Box, Typography, IconButton, BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import MovieFilterRoundedIcon from "@mui/icons-material/MovieFilterRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import VideoLibraryRoundedIcon from "@mui/icons-material/VideoLibraryRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import { Link, useLocation } from "react-router-dom";
import { SearchBar } from "./";

const Navbar = () => {
  const location = useLocation();
  const active = location.pathname.startsWith("/shorts") ? "/shorts" : location.pathname.startsWith("/library") ? "/library" : location.pathname.startsWith("/settings") ? "/settings" : "/";
  return <>
    <Stack direction="row" alignItems="center" px={{xs:2,md:3}} py={1.5} sx={{position:"sticky",top:0,zIndex:20,background:"rgba(9,11,16,.94)",backdropFilter:"blur(18px)",borderBottom:"1px solid rgba(255,255,255,.07)",justifyContent:"space-between",gap:2}}>
      <Link to="/" style={{display:"flex",alignItems:"center",gap:9,color:"white",minWidth:0}}>
        <Box sx={{width:34,height:34,borderRadius:2,background:"linear-gradient(135deg,#ff3158,#ff7a45)",display:"grid",placeItems:"center",fontWeight:900}}>A</Box>
        <Typography fontWeight={900} letterSpacing="-.5px" sx={{color:"white",display:{xs:"none",sm:"block"}}}>ABHI <span style={{color:"#ff526e"}}>PLAY</span></Typography>
      </Link>
      <Box sx={{flex:1,maxWidth:560}}><SearchBar /></Box>
      <IconButton component={Link} to="/settings" sx={{color:"white"}} aria-label="Settings"><SettingsRoundedIcon/></IconButton>
    </Stack>
    <Paper elevation={0} sx={{position:"fixed",bottom:0,left:0,right:0,zIndex:30,display:{xs:"block",md:"none"},background:"rgba(13,16,23,.97)",borderTop:"1px solid rgba(255,255,255,.1)"}}>
      <BottomNavigation showLabels value={active} sx={{background:"transparent", "& .MuiBottomNavigationAction-root":{color:"#9299a8",minWidth:0},"& .Mui-selected":{color:"#ff526e"}}}>
        <BottomNavigationAction component={Link} to="/" label="Home" value="/" icon={<HomeRoundedIcon/>}/>
        <BottomNavigationAction component={Link} to="/shorts" label="Shorts" value="/shorts" icon={<MovieFilterRoundedIcon/>}/>
        <BottomNavigationAction component={Link} to="/" label="Explore" value="/explore" icon={<ExploreRoundedIcon/>}/>
        <BottomNavigationAction component={Link} to="/library" label="Library" value="/library" icon={<VideoLibraryRoundedIcon/>}/>
      </BottomNavigation>
    </Paper>
  </>;
};
export default Navbar;
