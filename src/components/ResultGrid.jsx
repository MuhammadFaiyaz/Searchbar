import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos } from "../api/mediaApi";
import { setError, setResults } from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search,
  );
  const searched = useSelector((state) => state.search.isSearched);
  
  async function getData() {
    try {
      dispatch(setError(null));
      let data = [];

      if (activeTab == "photos") {
        const response = await fetchPhotos(query);
        data = response.results.map((item) => ({
          id: item.id,
          type: "photo",
          thumbnail: item.urls.thumb,
          src: item.urls.full,
          title: item.alt_description,
        }));
      }

      if (activeTab == "videos") {
        const response = await fetchVideos(query);
        data = response.videos.map((item) => ({
          id: item.id,
          type: "video",
          thumbnail: item.image,
          src: item.url,
          title: item.user.name,
        }));
    }
      dispatch(setResults(data));
    } catch (error) {
      dispatch(setError(error.message));
    }
  }

  useEffect(
      function () {
      if (!query) return;
      getData();
    },
    [query, activeTab],
  );

  if (!searched) return null;
  if (error) return <h1 className="text-red-600 text-center py-8">Error: {error}</h1>;
  if (loading) return <h1 className="text-center py-8 text-gray-600">Loading...</h1>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {results.map((item, idx) => {
        return (
          <ResultCard key={idx} item={item}/>
        );
      })}
    </div>
  );
};

export default ResultGrid;