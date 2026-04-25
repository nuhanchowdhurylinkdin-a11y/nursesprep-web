/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { VAPID_KEY, messaging } from "@/lib/firebase";
import { getToken, onMessage } from "firebase/messaging";
import { useEffect } from "react";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function requestNotificationPermission(accessToken: string) {
  if (!messaging || typeof window === "undefined") return null;
  if (!API_URL) {
    console.warn("Missing NEXT_PUBLIC_BASE_URL; skipping FCM token save.");
  }

  try {
    if (!("Notification" in window)) {
      console.warn("Notifications are not supported in this browser.");
      return null;
    }
    if (!("serviceWorker" in navigator)) {
      console.warn("Service workers are not supported in this browser.");
      return null;
    }
    // Web Push (and FCM on the web) requires a secure context (HTTPS),
    // except for `http://localhost` which browsers treat as secure.
    if (!window.isSecureContext && window.location.hostname !== "localhost") {
      console.warn(
        `Insecure context (${window.location.origin}). Use HTTPS (or localhost) for push notifications.`,
      );
      return null;
    }
    if (!VAPID_KEY?.trim()) {
      console.warn("Missing VAPID key; skipping FCM token request.");
      return null;
    }

    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("Notification permission denied");
      return null;
    }

    // Register service worker explicitly
    const registration =
      (await navigator.serviceWorker.getRegistration("/")) ??
      (await navigator.serviceWorker.register("/firebase-messaging-sw.js", {
        scope: "/",
      }));
    await navigator.serviceWorker.ready;

    const fcmToken = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    if (!fcmToken) return null;

    if (API_URL) {
      await fetch(`${API_URL}/users/fcm-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ fcmToken }),
      });
    }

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
