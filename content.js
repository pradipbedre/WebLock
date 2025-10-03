(function () {
  function init() {
    if (document.getElementById("weblocker-modal")) return;

    // Full screen overlay
    const modal = document.createElement("div");
    modal.id = "weblocker-modal";
    Object.assign(modal.style, {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "#050505",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999999,
      flexDirection: "column",
    });

    // Center box
    const box = document.createElement("div");
    Object.assign(box.style, {
      backgroundColor: "#fff",
      padding: "30px 40px",
      borderRadius: "10px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      textAlign: "center",
      minWidth: "320px",
    });

    box.innerHTML = `
      <h2 style="margin-bottom:20px;">Enter Password</h2>
      <input type="password" id="weblocker-pass" placeholder="Password"
        style="
          width:100%;
          padding:10px;
          font-size:16px;
          border:1px solid #ccc;
          border-radius:4px;
          box-sizing:border-box;
        "
      />
      <button id="weblocker-btn"
        style="
          margin-top:20px;
          padding:10px 20px;
          font-size:16px;
          border:none;
          background-color:#007bff;
          color:white;
          border-radius:4px;
          cursor:pointer;
        "
      >
        Access Website
      </button>
      <div id="weblocker-toast" style="
        margin-top:15px;
        min-height:24px;
        color:red;
        font-weight:bold;
        opacity:0;
        transition: opacity 0.3s;
      "></div>
    `;

    modal.appendChild(box);

    // Wait for body to be available
    if (document.body) {
      document.body.appendChild(modal);
      document.body.style.overflow = "hidden";
    } else {
      // If body doesn't exist yet, wait for DOMContentLoaded
      document.addEventListener("DOMContentLoaded", function () {
        document.body.appendChild(modal);
        document.body.style.overflow = "hidden";
      });
    }

    // Helper to get password hash
    function getPasswordHash() {
      return new Promise((resolve, reject) => {
        chrome.storage.local.get("passwordHash", (result) => {
          if (chrome.runtime.lastError) reject(chrome.runtime.lastError);
          else resolve(result.passwordHash || null);
        });
      });
    }

    // Helper for toast message
    function showToast(message) {
      const toast = document.getElementById("weblocker-toast");
      if (toast) {
        toast.textContent = message;
        toast.style.opacity = 1;
        setTimeout(() => (toast.style.opacity = 0), 2000);
      }
    }

    // Button click handler
    function setupButtonHandler() {
      const button = document.getElementById("weblocker-btn");
      if (button) {
        button.addEventListener("click", handleButtonClick);
      } else {
        // Retry if button not available yet
        setTimeout(setupButtonHandler, 100);
      }
    }

    async function handleButtonClick() {
      const input = document.getElementById("weblocker-pass");
      if (!input) return;

      const password = input.value;

      try {
        const storedHash = await getPasswordHash();
        if (!storedHash) {
          showToast("No password set!");
          return;
        }

        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest("SHA-256", data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hash = hashArray
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");

        if (hash === storedHash) {
          // Notify background script that website is now unlocked
          chrome.runtime.sendMessage({ action: "websiteUnlocked" });

          modal.remove();
          if (document.body) {
            document.body.style.overflow = "";
          }
        } else {
          showToast("Wrong password ❌");
        }
      } catch (err) {
        console.error("Error accessing storage:", err);
        showToast("Error accessing storage!");
      }
    }

    // Setup button handler with retry mechanism
    setupButtonHandler();

    // Auto-focus on input when available
    function focusInput() {
      const input = document.getElementById("weblocker-pass");
      if (input) {
        input.focus();
      } else {
        setTimeout(focusInput, 100);
      }
    }
    focusInput();
  }

  // Start initialization based on current document state
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
