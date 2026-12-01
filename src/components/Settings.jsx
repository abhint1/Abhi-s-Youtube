import React, { useEffect, useState } from "react";
import { Box, Divider, FormControlLabel, Switch, Typography } from "@mui/material";
import { readLocalData, togglePreference } from "../utils/localStore";

const Settings = () => {
  const [preferences, setPreferences] = useState(readLocalData().preferences);
  useEffect(() => { const refresh=()=>setPreferences(readLocalData().preferences); window.addEventListener("abhi-local-data",refresh); return ()=>window.removeEventListener("abhi-local-data",refresh); }, []);
  const change = (key) => (event) => { togglePreference(key,event.target.checked); setPreferences(readLocalData().preferences); };
  return <Box className="page-wrap">
    <Typography variant="h4" fontWeight="800" mb={1}>Settings</Typography>
    <Typography color="text.secondary" mb={3}>Your preferences stay on this device.</Typography>
    <Box className="settings-panel">
      <Typography variant="h6" fontWeight="700">Viewing experience</Typography>
      <FormControlLabel control={<Switch checked={!!preferences.distractionFree} onChange={change("distractionFree")}/>} label="Distraction-free mode"/>
      <Typography variant="body2" color="text.secondary" mb={2}>Reduce recommendation distractions and focus on the video you chose.</Typography>
      <Divider sx={{borderColor:"rgba(255,255,255,.1)",my:1}}/>
      <FormControlLabel control={<Switch checked={!!preferences.dataSaver} onChange={change("dataSaver")}/>} label="Data saver"/>
      <Typography variant="body2" color="text.secondary" mb={2}>Prefer lighter browsing and avoid optional preloading. Provider playback quality may still be controlled by the video source.</Typography>
      <Divider sx={{borderColor:"rgba(255,255,255,.1)",my:1}}/>
      <FormControlLabel control={<Switch checked={preferences.shortsEnabled !== false} onChange={change("shortsEnabled")}/>} label="Show Shorts tab"/>
      <Typography variant="body2" color="text.secondary">Short-form discovery is experimental and depends on available video sources.</Typography>
    </Box>
    <Box className="settings-panel" mt={2}>
      <Typography variant="h6" fontWeight="700">Privacy & storage</Typography>
      <Typography color="text.secondary" variant="body2">Library, history and preferences are stored locally in this app. Clearing app data or uninstalling the app may erase them. Cloud sync is not enabled.</Typography>
    </Box>
  </Box>;
};
export default Settings;
