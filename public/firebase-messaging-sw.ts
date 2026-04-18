// importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
// importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

// firebase.initializeApp({
//   apiKey: "YOUR_API_KEY",                    // ← Replace with real value
//   authDomain: "nurse-prep.firebaseapp.com",
//   projectId: "nurse-prep",
//   storageBucket: "nurse-prep.appspot.com",
//   messagingSenderId: "YOUR_SENDER_ID",
//   appId: "YOUR_APP_ID"
// });

// const messaging = firebase.messaging();

// messaging.onBackgroundMessage((payload) => {
//   const { title, body } = payload.notification || {};
//   self.registration.showNotification(title || "NursePrep", {
//     body: body || "You have a new notification",
//     icon: "/logo.png",
//     badge: "/logo.png",
//     data: payload.data,
//   });
// });