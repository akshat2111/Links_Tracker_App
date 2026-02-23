# 🔗 Link Tracker App

A simple and clean web application to save, manage, and delete useful links in real-time using Firebase Realtime Database.

This project allows users to store links permanently in the cloud and manage them instantly.

---

## 🚀 Features

- ✅ Add custom links
- ✅ Real-time data sync with Firebase
- ✅ Delete individual links
- ✅ Delete all links (double click)
- ✅ Prevent empty inputs
- ✅ Cloud-based storage
- ✅ Automatically updates UI on database changes

---

## 🛠 Tech Stack

- HTML
- CSS
- JavaScript (ES Modules)
- Firebase Realtime Database

---

## 🔥 How It Works

When a link is added:

```js
push(referenceInDB, inputEl.value)
```

Firebase stores it like:

```
Links/
   -uniqueKey1: "https://google.com"
   -uniqueKey2: "https://github.com"
```

- `push()` generates a unique key
- `onValue()` listens for real-time updates
- `Object.entries()` preserves Firebase keys
- `remove(ref)` deletes specific links

The UI automatically re-renders whenever the database changes.

---

## 🧠 Key Concepts Learned

- Working with Firebase Realtime Database
- Understanding key-value data structure
- Using `Object.entries()` for key preservation
- Event delegation in JavaScript
- Real-time UI updates

---

## 📦 Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/your-username/link-tracker.git
```

2. Open the project folder.

3. Connect your own Firebase project:
   - Create a project at https://firebase.google.com
   - Enable Realtime Database
   - Replace `databaseURL` inside `firebaseConfig`

4. Open `index.html` in browser.

---

## 🌍 Deployment

You can deploy this app using:

- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

---

## 📌 Future Improvements

- Add authentication
- Add duplicate prevention
- Add link categories
- Add search functionality
- Add dark mode
- Add link validation

---

## 👨‍💻 Author

Built by Akshat verma

---

## 📄 License

This project is open source and available under the MIT License.
