export const setCookie = (name: string, value: string, days = 7) => {
  if (typeof document === "undefined") return;
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 86400000);

  const encodedValue = encodeURIComponent(value);
  const isHttps = typeof window !== "undefined" && window.location.protocol === "https:";

  // Note: SameSite=Strict can cause cookies to be omitted on some first-load navigations.
  // Lax is a safer default for session cookies in typical web apps.
  document.cookie = `${name}=${encodedValue}; expires=${expires.toUTCString()}; path=/; SameSite=Lax${
    isHttps ? "; Secure" : ""
  }`;
};

export const getCookie = (name: string): string | null => {
  if (typeof document === "undefined") return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const raw = parts.pop()?.split(";").shift() || null;
    return raw ? decodeURIComponent(raw) : null;
  }
  return null;
};

export const deleteCookie = (name: string) => {
  if (typeof document === "undefined") return;
  const isHttps = typeof window !== "undefined" && window.location.protocol === "https:";
  const secure = isHttps ? "; Secure" : "";
  document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; SameSite=Lax${secure};`;
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax${secure};`;
};
