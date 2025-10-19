import { useState } from "react";
import usePersistedState from "./hooks/usePersistedState";

export default function App() {
  const [bookmarks, setBookmarks] = usePersistedState("bookmarks", []);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const handleAdd = () => {
    if (name && url) {
      setBookmarks([...bookmarks, { id: Date.now(), name, url }]);
      setName("");
      setUrl("");
    } else {
      alert("Please enter both name and URL");
    }
  };
  
  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  const handleRemove = (id) => {
    setBookmarks(bookmarks.filter((bookmark) => bookmark.id !== id));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#242424] text-white">
      <div className="bg-[#2b2b2b] p-8 rounded-md w-full max-w-md border border-indigo-500/40">
        <h1 className="text-3xl font-semibold text-center mb-8 text-indigo-300">
          Bookmark Saver
        </h1>

        <form className="space-y-4 mb-6">
          <input
            className="w-full p-3 rounded-md bg-[#242424] text-gray-200 placeholder-gray-500 border border-indigo-500/40 focus:border-indigo-500/70 focus:ring-0 outline-none transition-colors"
            type="text"
            placeholder="Bookmark Name"
            value={name}
            onChange={handleNameChange}/>
          <input
            className="w-full p-3 rounded-md bg-[#242424] text-gray-200 placeholder-gray-500 border border-indigo-500/40 focus:border-indigo-500/70 focus:ring-0 outline-none transition-colors"
            type="text"
            placeholder="Bookmark URL"
            value={url}
            onChange={handleUrlChange}/>
          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-2 rounded-md bg-indigo-500/30 text-indigo-200 hover:bg-indigo-500/50 transition-colors font-medium cursor-pointer">
            Add Bookmark
          </button>
        </form>

        {/* Scrollable Bookmarks List */}
        <div className="space-y-3 max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-indigo-500/40 scrollbar-track-[#2b2b2b]">
          {bookmarks.map((bookmark, i) => (
            <div
              key={bookmark.id}
              className="flex justify-between items-center p-3 bg-[#242424] border border-indigo-500/40 rounded-md">
              <a
                href={bookmark.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-500 transition-colors cursor-pointer">
                {bookmark.name}
              </a>
              <button
                type="button"
                onClick={() => handleRemove(bookmark.id)}
                className="text-red-400 hover:text-red-500 transition-colors cursor-pointer">
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
