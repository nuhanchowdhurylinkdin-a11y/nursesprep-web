# Notification System Guide

## Overview

The notification system combines **Firebase Cloud Messaging (FCM)** for push delivery with **Redux RTK Query** for state management and a REST API for persistence.

---

## Architecture

```
Firebase FCM (push delivery)
        │
        ▼
Service Worker (background) ──► System notification shown by browser
        │
        ▼
NotificationListener (foreground) ──► Toast popup (bottom-right)
        │
        ▼
Backend API ──► Redux RTK Query ──► NotificationDropdown / NotificationModal
```

---

## Key Files

| File | Role |
|------|------|
| `lib/firebase.ts` | Firebase app init, exports `messaging` and `VAPID_KEY` |
| `app/firebase-messaging-sw.js/route.ts` | Service worker served at `/firebase-messaging-sw.js` — handles background push messages |
| `hooks/useNotifications.ts` | `requestNotificationPermission()` registers SW + saves FCM token to backend; `useNotificationListener()` listens for foreground messages |
| `components/common/NotificationListener.tsx` | Mounts in layout, shows toast for foreground notifications |
| `redux/features/api/user/notificationApi.ts` | RTK Query endpoints for all notification CRUD |
| `components/layout/dashboard/NotificationDropdown.tsx` | Bell dropdown — lists notifications, opens modal on click |
| `components/layout/dashboard/NotificationModal.tsx` | Full-detail modal shown when a notification is clicked |
| `components/layout/dashboard/DashboardHeader.tsx` | Renders bell icon with unread badge, polls count every 30s |

---

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/notifications/my` | Fetch all notifications for current user |
| GET | `/notifications/my/unread-count` | Get unread count (polled every 30s) |
| PATCH | `/notifications/:id/read` | Mark a single notification as read |
| PATCH | `/notifications/my/read-all` | Mark all as read |
| DELETE | `/notifications/:id` | Delete a single notification |
| DELETE | `/notifications/my/all` | Clear all notifications |
| POST | `/users/fcm-token` | Save device FCM token for push delivery |

---

## How It Works

### 1. Permission + FCM Token Registration

Called once after login (in `NotificationListener` or auth flow):

```ts
import { requestNotificationPermission } from "@/hooks/useNotifications";

await requestNotificationPermission(accessToken);
```

This:
- Requests browser notification permission
- Registers the service worker at `/firebase-messaging-sw.js`
- Gets an FCM token from Firebase using the VAPID key
- POSTs the token to `/users/fcm-token` so the backend can target this device

### 2. Background Notifications (app closed / tab not focused)

Handled by the service worker (`app/firebase-messaging-sw.js/route.ts`). Firebase delivers the push, the SW calls `showNotification()` — the user sees a system notification.

### 3. Foreground Notifications (app open)

`NotificationListener` (mounted in the dashboard layout) uses `useNotificationListener()` to subscribe to `onMessage` from Firebase. When a message arrives, it shows a toast via `react-hot-toast`.

### 4. Viewing Notifications (Dropdown)

`DashboardHeader` polls `/notifications/my/unread-count` every 30 seconds and shows a red badge on the bell icon. Clicking the bell opens `NotificationDropdown`, which fetches all notifications via RTK Query.

### 5. Clicking a Notification (Modal)

Clicking any notification item in the dropdown:
1. Opens `NotificationModal` centered on screen with full title + message
2. If the notification was unread, immediately calls `PATCH /notifications/:id/read`
3. RTK Query invalidates the `Notifications` tag, refreshing the list and unread count

### 6. Notification Types

| Type | Icon | Color |
|------|------|-------|
| `alert` | AlertCircle | Red |
| `success` | CheckCircle2 | Emerald |
| `info` | Info | Blue |
| _(default)_ | Bell | Slate |

---

## Adding a New Notification Trigger (Backend)

When the backend sends a push via FCM, include:

```json
{
  "notification": {
    "title": "Your exam result is ready",
    "body": "You scored 87% on NCLEX Practice Set 3"
  },
  "data": {
    "type": "success",
    "notificationId": "abc123"
  }
}
```

The `type` field controls the icon/color in the UI.

---

## Environment Variables Required

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

The VAPID key is hardcoded in `lib/firebase.ts` — move it to an env var if needed.
