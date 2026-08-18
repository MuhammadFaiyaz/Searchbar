import React from "react";
import { fetchPhotos, fetchVideos } from "./api/mediaApi";
import SearchBar from "./components/Searchbar";
import "./index.css"
import Tabs from "./components/Tabs";
import ResultGrid from "./components/ResultGrid";
const App = () => {
  return (
    <>
    <SearchBar />
    <Tabs/>
    <ResultGrid/>
    </>
  );
};

export default App;
