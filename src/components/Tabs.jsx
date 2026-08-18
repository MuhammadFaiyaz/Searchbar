import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos"];

  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  const searched = useSelector((state) => state.search.isSearched);
  if (!searched) return null;

  return (
    <div className="flex justify-center gap-2 mt-4">
      {tabs.map(function (elem, idx) {
        return (
          <button
            key={idx}
            onClick={() => dispatch(setActiveTab(elem))}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
              activeTab === elem
                ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm"
                : "text-indigo-300/70 hover:bg-white/5 hover:text-indigo-100"
            }`}
          >
            {elem}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
