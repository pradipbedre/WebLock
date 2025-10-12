# 🔒 WebLock – Protect Your Websites with a Password

**WebLock** is a lightweight Chrome extension that lets you **lock any website** behind a password.  
Perfect for keeping your personal or work-related sites private — even on shared devices.

---

## 🚀 Features

- 🔐 **Password Protection** – Lock any website you choose.  
- ⚙️ **Simple Dashboard** – Add or remove locked sites easily.  
- 🧠 **Auto Lock Detection** – Automatically blocks access to locked websites.  
- 💾 **Secure Storage** – All passwords and settings are securely stored using Chrome’s local storage API.  
- 🧹 **Auto Cleanup** – Data is cleared on uninstall or new install to ensure privacy.  
- 🌗 **Modern UI** – Clean and intuitive interface for easy use.

---

## 🧩 How It Works

1. Install **WebLock** from the Chrome Extensions page.  
2. Open the extension popup and **set a password**.  
3. Add websites you want to lock (e.g. `https://www.youtube.com`).  
4. When someone opens that site, a **password screen** appears before access.  
5. Enter the password to unlock and access the website.

---

## 🛠️ Tech Stack

- **Manifest V3 (Chrome Extension)**
- **JavaScript (Vanilla JS)**
- **HTML + CSS (Tailwind optional)**
- **Chrome APIs:** `storage`, `tabs`, `scripting`, `runtime`

---

## 📂 Folder Structure

```bash
weblock/
├── manifest.json
├── background.js
├── content.js
├── index.html
├── popup.js
├── icons/
│ ├── icon16.png
│ ├── icon32.png
│ ├── icon48.png
│ └── icon128.png
└── README.md
```


---

## 🔧 Permissions Used

- `storage` – Save locked sites and password securely.  
- `scripting` – Inject the password modal when a locked website loads.  
- `tabs` – Detect active tab URL to check if it’s locked.  
- `host_permissions` – Allow WebLock to monitor all URLs.

---

## ⚙️ Installation (Developer Mode)

1. Clone or download this repository.  
2. Open Chrome and go to `chrome://extensions/`.  
3. Enable **Developer Mode** (top right).  
4. Click **Load unpacked** and select your `weblock` folder.  
5. Done ✅ — WebLock is now ready to use.

---

## 🧹 Data Privacy

- All data (password and locked sites) is stored locally on your browser.  
- When you uninstall WebLock, **all stored data is automatically deleted**.  
- WebLock does **not** send or store any data externally.

---

## 🖼️ Icon Credits

- Icon designed using [Material Icons](https://fonts.google.com/icons).  
- Licensed under [Apache 2.0 License](https://www.apache.org/licenses/LICENSE-2.0).

---

## 💡 Future Enhancements

- Add multiple user profiles.  
- Support for time-based auto-locks.  
- Sync locked websites across Chrome devices.  
- Optional biometric unlock (if supported by browser).

---

## 👨‍💻 Author

**Pradip Bedre**  
Full Stack Developer | Software Engineer | Builder of useful things 🚀  
📧 [pradipbedreofficial@gmail.com]

---

⭐ If you like WebLock, consider sharing it with others or starring the repo!



## 📌 Minimal Extension Flow

manifest.json → tells Chrome what to load.

popup.html → UI when icon is clicked.

background.js → runs behind the scenes.

content.js → injected into webpages.


## 🔄 How They Talk to Each Other

Popup ↔ Background → sendMessage

Content Script ↔ Background → sendMessage

Popup ↔ Content Script → usually go through Background

So:

    Popup = UI

    Background = brain

    Content script = hands inside the webpage