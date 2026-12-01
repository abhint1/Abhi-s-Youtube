import React, { useEffect, useState } from "react";
import { Box, Divider, FormControlLabel, Switch, Typography } from "@mui/material";
import { readLocalData, togglePreference } from "../utils/localStore";

const Settings = () => {
  const [preferences, setPreferences] = useState(readLocalData().preferences);
  useEffect(() => { const refresh=()=>setPreferences(readLocalData().preferences); window.addEventListener("abhi-local-data",refresh); return ()=>window.removeEventListener("abhi-local-data",refresh); }, []);
  const change = (key) => (event) => { togglePreference(key,event.target.checked); setPreferences(readLocalData().preferences); };
  return <Box className="page-wrap">
    <Typography variant="h4" fontWeight="850" mb={1} sx={{color:"#183d38"}}>Settings</Typography>
    <Typography sx={{color:"#718581"}} mb={3}>Make ATUBE feel right for you. Your preferences stay on this device.</Typography>
    <Box className="settings-panel">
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