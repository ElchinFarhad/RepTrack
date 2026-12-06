// Native iPhone features, used only inside the RepTrack iOS app (built with Capacitor).
// On the website every function here quietly does nothing.

const cap = window.Capacitor;
export const isNative = !!(cap && typeof cap.isNativePlatform === "function" && cap.isNativePlatform());
// Talk to the native plugins directly through the iOS bridge (no bundler needed).
const call = (plugin, method, options = {}) =>
  isNative && typeof cap.nativePromise === "function" ? cap.nativePromise(plugin, method, options) : Promise.reject(new Error("not native"));

/* ---- durable storage (iOS UserDefaults) — a second copy of everything next to the WebView storage ---- */
// Writes are held back until the saved copies have been read at startup,
// so a fresh/empty start can never overwrite your saved data.
let ready = false;
export function markNativeReady() { ready = true; }
export function nativeSet(key, value) {
  if (!isNative || !ready) return;
  call("Preferences", "set", { key, value }).catch(() => {});
}
export async function nativeGet(key) {
  if (!isNative) return null;
  try {
    return (await call("Preferences", "get", { key }))?.value ?? null;
  } catch {
    return null;
  }
}

/* ---- vibration ---- */
export function vibrate() {
  if (!isNative) return false;
  [0, 450, 900].forEach((t) => setTimeout(() => call("Haptics", "vibrate", { duration: 300 }).catch(() => {}), t));
  return true;
}

/* ---- rest-over notification: alerts you even when the phone is locked or you're in another app ---- */
const REST_ID = 4242;
let allowed = null;
export async function scheduleRestEnd(atMs) {
  if (!isNative) return;
  try {
    if (allowed === null) {
      const r = await call("LocalNotifications", "requestPermissions");
      allowed = r.display === "granted";
    }
    if (!allowed) return;
    await call("LocalNotifications", "cancel", { notifications: [{ id: REST_ID }] });
    if (atMs - Date.now() < 1500) return;
    await call("LocalNotifications", "schedule", {
      notifications: [{
        id: REST_ID,
        title: "Rest is over 💪",
        body: "Time for your next set.",
        schedule: { at: new Date(atMs), allowWhileIdle: true },
      }],
    });
  } catch {}
}
export function cancelRestEnd() {
  if (!isNative) return;
  call("LocalNotifications", "cancel", { notifications: [{ id: REST_ID }] }).catch(() => {});
}
