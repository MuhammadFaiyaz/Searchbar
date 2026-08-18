import React, { useState } from "react";
import { ExternalLink, Play, Download, Heart } from "lucide-react";

const ResultCard = ({ item }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleView = () => window.open(item.src, "_blank");

  const handleDownload = (e) => {
    e.stopPropagation();
    const link = document.createElement("a");
    link.href = item.src;
    link.download = item.title || "download";
    link.target = "_blank";
    link.click();
  };

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked((prev) => !prev);
  };

  return (
    <div
      onClick={handleView}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-indigo-400/10 bg-white/5 shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-lg hover:shadow-violet-500/10"
    >
      {/* Image container */}
      <div className="relative aspect-square w-full overflow-hidden bg-indigo-950/40">
        {!imgLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-indigo-900/40 to-violet-900/40" />
        )}

        <img
          src={item.thumbnail}
          alt={item.title}
          onLoad={() => setImgLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Gradient scrim for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Video play indicator */}
        {item.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <Play className="h-5 w-5 fill-white text-white" />
            </div>
          </div>
        )}

        {/* Type badge */}
        <span className="absolute left-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-medium capitalize text-indigo-50 backdrop-blur-sm">
          {item.type}
        </span>

        {/* Like button */}
        <button
          onClick={handleLike}
          aria-label="Like"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-colors duration-200 hover:bg-black/60"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-colors ${
              liked ? "fill-rose-500 text-rose-500" : "text-indigo-50"
            }`}
          />
        </button>

        {/* Hover action row */}
        <div className="absolute inset-x-2 bottom-2 flex translate-y-2 gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleView();
            }}
            className="flex flex-1 items-center justify-center gap-1 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 py-1.5 text-xs font-medium text-white shadow-sm transition hover:from-indigo-400 hover:to-violet-500"
          >
            <ExternalLink className="h-3 w-3" />
            View
          </button>
          <button
            onClick={handleDownload}
            aria-label="Download"
            className="flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-indigo-50 backdrop-blur-sm transition hover:bg-white/20"
          >
            <Download className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Card content */}
      <div className="p-3">
        <h3 className="line-clamp-1 text-sm font-medium text-indigo-50 transition-colors group-hover:text-violet-300">
          {item.title || "Untitled"}
        </h3>
      </div>
    </div>
  );
};

export default ResultCard;