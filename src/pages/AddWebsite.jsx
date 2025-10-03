import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AddWebsite = () => {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const navigate = useNavigate();

  const handleAddWebsite = () => {
    if (!name || !url) {
      toast.error("Please enter both name and website URL");
      return;
    }

    const newEntry = { name, url };

    if (chrome?.storage?.local) {
      chrome.storage.local.get("lockedWebsites", (result) => {
        const current = result.lockedWebsites || [];
        // Check for duplicate URL
        if (current.some((site) => site.url === url)) {
          toast.error("This website is already locked ❌");
          return;
        }
        const newSites = [...current, newEntry];
        chrome.storage.local.set({ lockedWebsites: newSites }, () => {
          toast.success("Website locked successfully ✅");
          setName("");
          setUrl("");
          setTimeout(() => navigate("/dashboard"), 500);
        });
      });
    } else {
      // Dev fallback
      const current = JSON.parse(localStorage.getItem("lockedWebsites")) || [];
      if (current.some((site) => site.url === url)) {
        toast.error("This website is already locked ❌");
        return;
      }
      const newSites = [...current, newEntry];
      localStorage.setItem("lockedWebsites", JSON.stringify(newSites));
      toast.success("Website locked successfully ✅");
      setName("");
      setUrl("");
      setTimeout(() => navigate("/dashboard"), 500);
    }
  };

  return (
    <div className="relative h-full bg-gray-50 p-4 flex flex-col">
      {/* Header top-left */}
      <h1 className="text-xl font-bold absolute top-4 left-4">Lock Website</h1>

      {/* Input section centered */}
      <div className="flex flex-col items-center justify-center flex-1 space-y-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Website Name"
          className="w-74 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-center"
        />
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Website URL (e.g. example.com)"
          className="w-74 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-center"
        />
        <button
          onClick={handleAddWebsite}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-40 mt-2"
        >
          Lock Website
        </button>
      </div>
    </div>
  );
};

export default AddWebsite;
