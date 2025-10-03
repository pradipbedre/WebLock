import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [websites, setWebsites] = useState([]);

  // Load websites
  useEffect(() => {
    if (chrome?.storage?.local) {
      chrome.storage.local.get("lockedWebsites", (result) => {
        setWebsites(result.lockedWebsites || []);
      });
    } else {
      const devSites = JSON.parse(localStorage.getItem("lockedWebsites")) || [];
      setWebsites(devSites);
    }
  }, []);

  const handleDelete = (url) => {
    const updatedSites = websites.filter((site) => site.url !== url);
    setWebsites(updatedSites);

    if (chrome?.storage?.local) {
      chrome.storage.local.set({ lockedWebsites: updatedSites }, () => {
        toast.success("Website removed ✅");
      });
    } else {
      localStorage.setItem("lockedWebsites", JSON.stringify(updatedSites));
      toast.success("Website removed ✅");
    }
  };

  return (
    <div className="p-4 h-full flex flex-col bg-gray-50">
      <h1 className="text-xl font-bold mb-4">Locked Websites</h1>

      {websites.length === 0 ? (
        <p className="text-gray-500 mx-auto mt-43 text-2xl">No websites locked yet.</p>
      ) : (
        <ul className="space-y-2 overflow-auto flex-1">
          {websites.map((site, idx) => (
            <li
              key={idx}
              className="bg-white shadow-md border rounded p-2 flex items-center justify-between hover:bg-gray-100 transition-colors"
            >
              {/* Website name and URL on the left */}
              <div className="flex  gap-5 justify-center ">
                <span className="font-medium">{site.name}</span>
                <span className="text-gray-500 text-sm">{site.url}</span>
              </div>

              {/* Delete icon on right */}
              <button
                onClick={() => handleDelete(site.url)}
                className="text-red-500 hover:text-red-700 p-1 rounded-full bg-white shadow"
                title="Remove"
              >
                <Trash2 size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
