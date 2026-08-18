import { Search, X } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery, setSearched } from "../redux/features/searchSlice";

export default function SearchBar() {
  const [text, setText] = useState("");

  const dispatch = useDispatch();
  const search = useSelector((state) => state.search.query);

  function handleSubmit(e) {
    e.preventDefault();
    if(text.trim()){
      dispatch(setQuery(text));
      dispatch(setSearched(true));
    }
  }
  function handleClear() {
    setText("");
  }

  return (
    <div className="flex justify-center mt-2">
      <form onSubmit={(e) => handleSubmit(e)} className="w-full max-w-md">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-indigo-300/70" />

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-lg border border-indigo-400/20 bg-white/5 py-2 pl-9 pr-20 text-sm text-indigo-50 placeholder-indigo-300/50 shadow-sm backdrop-blur-md outline-none transition focus:border-violet-400/60 focus:ring-2 focus:ring-violet-500/30"
          />

          {text && (
            <button
              type="button"
              aria-label="Clear search"
              className="absolute right-20 text-indigo-300/60 transition hover:text-indigo-100"
              onClick={handleClear}
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <button
            type="submit"
            aria-label="Search"
            className="absolute right-0 top-0 h-full rounded-r-lg rounded-l-none bg-gradient-to-br from-indigo-500 to-violet-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:from-indigo-400 hover:to-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
