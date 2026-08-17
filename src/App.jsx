import React from "react";
import { fetchPhotos, fetchVideos } from "./api/mediaApi";

const App = () => {
  return (
    <>
      <h1 className="text-3xl font-bold underline">Hello world! Faiyaz Khan</h1>
      <button
        onClick={async () => {
          const data = await fetchPhotos("cat");
          console.log(data);
        }}
      >
        Get photos
      </button>
      <button
        onClick={async () => {
          const data = await fetchVideos("cat");
          console.log(data.videos)
        }}
      >
        Get videoes
      </button>
    </>
  );
};

export default App;
