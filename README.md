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