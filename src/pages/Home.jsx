import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { toast } from "react-toastify";

// Utility: hash password
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

const Home = () => {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(null); // Start with null to indicate loading
  const [storedHash, setStoredHash] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkPasswordExists = async () => {
      if (chrome?.storage?.local) {
        chrome.storage.local.get("passwordHash", (result) => {
          if (result.passwordHash) {
            setStoredHash(result.passwordHash);
            setIsFirstTime(false); // Password exists - show login
          } else {
            setIsFirstTime(true); // No password - show set password
          }
        });
      } else {
        // For dev testing outside Chrome extension
        console.log("Chrome storage not available, running in dev mode");
        const devHash = localStorage.getItem("passwordHash");
        if (devHash) {
          setStoredHash(devHash);
          setIsFirstTime(false); // Password exists in localStorage - show login
        } else {
          setIsFirstTime(true); // No password - show set password
        }
      }
    };

    checkPasswordExists();
  }, []);

  const handleSetPassword = async () => {
    if (!password) {
      toast.error("Please enter a password");
      return;
    }

    setIsLoading(true);
    try {
      const hash = await hashPassword(password);

      if (chrome?.storage?.local) {
        chrome.storage.local.set({ passwordHash: hash }, () => {
          setStoredHash(hash);
          setPassword("");
          setIsFirstTime(false); // Switch to login screen
          toast.success("Password set successfully! ✅");
        });
      } else {
        // For dev environment
        localStorage.setItem("passwordHash", hash);
        setStoredHash(hash);
        setPassword("");
        setIsFirstTime(false); // Switch to login screen
        toast.success("Password set successfully! ✅");
      }
    } catch (error) {
      toast.error("Error setting password");
      console.error("Error setting password:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!storedHash) {
      toast.error("Password not found. Please refresh.");
      return;
    }

    if (!password) {
      toast.error("Please enter your password");
      return;
    }

    setIsLoading(true);
    try {
      const enteredHash = await hashPassword(password);
      if (enteredHash === storedHash) {
        toast.success("Login successful! ✅");
        // Small delay to show success message before navigation
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        toast.error("Wrong password ❌");
        setPassword("");
      }
    } catch (error) {
      toast.error("Error during login");
      console.error("Error during login:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFirstTime) {
      handleSetPassword();
    } else {
      handleLogin();
    }
  };

  // Show loading while checking storage
  if (isFirstTime === null) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-6">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-6">
      <h1 className={`text-2xl font-bold ${isFirstTime ? "mb-2" : "-mb-4"}`}>
        {isFirstTime ? "Set Your Password" : "Welcome"}
      </h1>
      <p className="mb-4 text-center">
        <span className="text-black">
          {" "}
          {isFirstTime ? "First Time You Have To Set Password" : ""}
        </span>
        <br />
        <span className="text-red-500 ">
          {" "}
          {isFirstTime
            ? "Please Remember The Password You Wont Able To Reset It :)"
            : ""}
        </span>
      </p>

      <form className="w-full max-w-xs flex flex-col" onSubmit={handleSubmit}>
        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder={
              isFirstTime ? "Create a password" : "Enter your password"
            }
            disabled={isLoading}
            autoFocus
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-2 top-2 text-gray-500 hover:text-gray-700"
            disabled={isLoading}
          >
            {show ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {isLoading ? "Processing..." : isFirstTime ? "Set Password" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Home;
