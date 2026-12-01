import React from "react";
import { Box, Chip, Stack } from "@mui/material";
import { categories } from "../utils/constants";

const Sidebar = ({ selectedCategory, setSelectedCategory }) => (
  <Box sx={{ width: "100%", overflow: "hidden", px: { xs: 1.5, md: 3 }, pt: 1.5 }}>
    <Stack direction="row" spacing={1} sx={{ overflowX: "auto", pb: 1, scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}>
      {categories.map((category) => (
        <Chip
          key={category.name}
          icon={category.icon}
          label={category.name}
          onClick={() => setSelectedCategory(category.name)}
          sx={{
            flexShrink: 0, height: 40, px: 0.5, borderRadius: "13px",
            fontWeight: 700, fontSize: 14,
            bgcolor: selectedCategory === category.name ? "#176B62" : "#edf3f2",
            color: selectedCategory === category.name ? "#fff" : "#314744",
            "& .MuiChip-icon": { color: selectedCategory === category.name ? "#fff" : "#52736e" },
            "&:hover": { bgcolor: selectedCategory === category.name ? "#12584f" : "#dfeae7" }
          }}
        />
      ))}
    </Stack>
  </Box>
);
export default Sidebar;
