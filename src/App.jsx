import React from "react";
import { fetchPhotos, fetchVideos } from "./api/mediaApi";
import SearchBar from "./components/Searchbar";
import "./index.css"
import Tabs from "./components/Tabs";
const App = () => {
  return (
    <>
    <SearchBar />
    <Tabs/>
    </>
  );
};

export default App;
