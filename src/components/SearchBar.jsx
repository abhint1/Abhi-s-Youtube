import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Paper, IconButton, InputBase } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const submit = event => {
    event.preventDefault();
    const query = searchTerm.trim();
    if (query) { navigate(`/search/${encodeURIComponent(query)}`); setSearchTerm(""); }
  };
  return <Paper component="form" onSubmit={submit} elevation={0} sx={{
    display:"flex",alignItems:"center",width:"100%",height:44,px:1,pl:1.8,
    border:"1px solid #dce9e4",borderRadius:99,bgcolor:"#f1f7f4",
    transition:"all .2s", "&:focus-within":{borderColor:"#168779",bgcolor:"#fff",boxShadow:"0 0 0 3px rgba(22,135,121,.09)"}
  }}>
    <InputBase value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="Search videos, music, creators…" inputProps={{"aria-label":"Search ATUBE"}} sx={{flex:1,minWidth:0,fontSize:14,color:"#203b37"}}/>
    {searchTerm && <IconButton size="small" onClick={()=>setSearchTerm("")} aria-label="Clear search"><CloseRoundedIcon sx={{fontSize:18,color:"#82958f"}}/></IconButton>}
    <IconButton type="submit" aria-label="Search" sx={{width:34,height:34,bgcolor:"#dcefe9",color:"#176b62","&:hover":{bgcolor:"#cce7df"}}}><SearchRoundedIcon fontSize="small"/></IconButton>
  </Paper>;
};
export default SearchBar;