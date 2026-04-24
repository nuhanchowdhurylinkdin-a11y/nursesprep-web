/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { VAPID_KEY, messaging } from "@/lib/firebase";
import { getToken, onMessage } from "firebase/messaging";
import { useEffect } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://your-api.com";

export async function requestNotificationPermission(accessToken: string) {
  if (!messaging || typeof window === "undefined") return null;

  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("Notification permission denied");
      return null;
    }

    // Register service worker explicitly
    const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js");

    const fcmToken = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    if (!fcmToken) return null;

    await fetch(`${API_URL}/users/fcm-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ fcmToken }),
    });

    console.log("FCM token saved successfully");
    return fcmToken;
  } catch (error) {
    console.error("Error getting FCM token:", error);
    return null;
  }
}

export function useNotificationListener(onNotification: (payload: any) => void) {
  useEffect(() => {
    if (!messaging) return;

    const unsubscribe = onMessage(messaging, (payload) => {
      console.log("Foreground notification:", payload);
      onNotification(payload);
    });

    return () => unsubscribe();
  }, [onNotification]);
}