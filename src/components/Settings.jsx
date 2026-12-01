import React, { useEffect, useState } from "react";
import { Box, Divider, FormControlLabel, Switch, Typography, TextField, Button, Stack } from "@mui/material";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import { readLocalData, togglePreference } from "../utils/localStore";

const Settings = () => {
  const [preferences, setPreferences] = useState(readLocalData().preferences);
  const [location, setLocation] = useState(readLocalData().preferences.location || "");
  const [locationStatus, setLocationStatus] = useState("");
  useEffect(() => {
    const refresh=()=>{const p=readLocalData().preferences;setPreferences(p);setLocation(p.location||"");};
    window.addEventListener("abhi-local-data",refresh);
    return ()=>window.removeEventListener("abhi-local-data",refresh);
  }, []);
  const change = key => event => { togglePreference(key,event.target.checked); setPreferences(readLocalData().preferences); };
  const saveLocation = () => { togglePreference("location",location.trim()); setLocationStatus(location.trim() ? "Location preference saved." : "Location preference cleared."); };
  const detectLocation = () => {
    if (!navigator.geolocation) { setLocationStatus("Location is not available on this device."); return; }
    setLocationStatus("Finding your area…");
    navigator.geolocation.getCurrentPosition(async ({coords}) => {
      try {
        const response=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`);
        const data=await response.json(); const a=data.address||{};
        const area=a.suburb||a.neighbourhood||a.city_district||a.city||a.town||a.county||a.state_district||"";
        if(area){setLocation(area);togglePreference("location",area);setLocationStatus(`Using ${area} for For You recommendations.`);}
        else setLocationStatus("Couldn't identify your area. Enter it manually.");
      } catch { setLocationStatus("Couldn't find your area. Enter it manually."); }
    },()=>setLocationStatus("Location permission was denied. You can enter a city or area manually."),{enableHighAccuracy:false,timeout:10000,maximumAge:3600000});
  };
  return <Box className="page-wrap">
    <Typography variant="h4" fontWeight="850" mb={1} sx={{color:"#183d38"}}>Settings</Typography>
    <Typography sx={{color:"#718581"}} mb={3}>Make ATUBE feel right for you. Your preferences stay on this device.</Typography>
    <Box className="settings-panel">
      <Typography variant="h6" fontWeight="800">Your location</Typography>
      <Typography variant="body2" sx={{color:"#718581"}} mb={2}>Choose an area to personalize the For You feed. You can also let ATUBE detect it when you want.</Typography>
      <Stack direction={{xs:"column",sm:"row"}} gap={1} alignItems={{sm:"center"}}>
        <TextField size="small" fullWidth value={location} onChange={e=>setLocation(e.target.value)} placeholder="Enter city or area, e.g. Ghaziabad" inputProps={{"aria-label":"Preferred location"}}/>
        <Button variant="contained" onClick={saveLocation} sx={{bgcolor:"#176b62",whiteSpace:"nowrap","&:hover":{bgcolor:"#12584f"}}}>Save area</Button>
        <Button variant="outlined" onClick={detectLocation} startIcon={<LocationOnRoundedIcon/>} sx={{whiteSpace:"nowrap",borderColor:"#b8d6cc",color:"#176b62"}}>Detect</Button>
      </Stack>
      {locationStatus && <Typography variant="caption" display="block" mt={1} sx={{color:"#617873"}}>{locationStatus}</Typography>}
      <Divider sx={{borderColor:"#e5eeea",my:2}}/>
      <Typography variant="h6" fontWeight="800">Viewing experience</Typography>
      <FormControlLabel control={<Switch checked={!!preferences.distractionFree} onChange={change("distractionFree")}/>} label="Distraction-free mode"/>
      <Typography variant="body2" sx={{color:"#718581"}} mb={2}>Keep browsing simple and focus on videos you choose.</Typography>
      <Divider sx={{borderColor:"#e5eeea",my:1}}/>
      <FormControlLabel control={<Switch checked={!!preferences.dataSaver} onChange={change("dataSaver")}/>} label="Data saver"/>
      <Typography variant="body2" sx={{color:"#718581"}} mb={2}>Reduce optional loading while browsing. Video quality may still be controlled by the video provider.</Typography>
      <Divider sx={{borderColor:"#e5eeea",my:1}}/>
      <FormControlLabel control={<Switch checked={preferences.shortsEnabled !== false} onChange={change("shortsEnabled")}/>} label="Show Shorts tab"/>
      <Typography variant="body2" sx={{color:"#718581"}}>Short-form videos depend on what the video provider makes available.</Typography>
    </Box>
    <Box className="settings-panel" mt={2}>
      <Typography variant="h6" fontWeight="800">Privacy & storage</Typography>
      <Typography sx={{color:"#718581"}} variant="body2">Your library, history and preferences are stored on this device. Clearing app data or uninstalling may erase them. Cloud sync is not enabled.</Typography>
    </Box>
  </Box>;
};
export default Settings;