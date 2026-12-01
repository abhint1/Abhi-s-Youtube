import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Box } from "@mui/material";
import { ChannelDetail, VideoDetail, SearchFeed, Navbar, Feed, Library, Settings, Shorts } from "./components";

const App = () => (
  <BrowserRouter>
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f8f7", color: "#203b37", pb: { xs: 9, md: 2 } }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/video/:id" element={<VideoDetail />} />
        <Route path="/channel/:id" element={<ChannelDetail />} />
        <Route path="/search/:searchTerm" element={<SearchFeed />} />
        <Route path="/shorts" element={<Shorts />} />
        <Route path="/library" element={<Library />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Box>
  </BrowserRouter>
);
export default App;