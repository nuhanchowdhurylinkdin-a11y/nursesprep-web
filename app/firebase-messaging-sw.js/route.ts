import { NextResponse } from "next/server";

export async function GET() {
  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
  };

  const script = `
    (() => {
      try {
        importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
        importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

        const firebaseConfig = ${JSON.stringify(firebaseConfig)};
        const hasConfig =
          firebaseConfig &&
          firebaseConfig.apiKey &&
          firebaseConfig.projectId &&
          firebaseConfig.messagingSenderId &&
          firebaseConfig.appId;

        if (!hasConfig) {
          console.warn("[FCM SW] Missing firebase config; background messaging disabled.");
          return;
        }

        firebase.initializeApp(firebaseConfig);

        const messaging = firebase.messaging();

        messaging.onBackgroundMessage((payload) => {
          console.log("Received background message:", payload);

          const notificationTitle = payload.notification?.title || "NursePrep";
          const notificationOptions = {
            body: payload.notification?.body || "You have a new notification",
            icon: "/logo.png",
            badge: "/logo.png",
            data: payload.data || {},
          };

          self.registration.showNotification(notificationTitle, notificationOptions);
        });
      } catch (err) {
        console.warn("[FCM SW] Initialization error:", err);
      }
    })();
  `;

  return new NextResponse(script, {
    headers: {
      "Content-Type": "application/javascript",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
}
