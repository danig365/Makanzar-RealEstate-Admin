// Save auth data to localStorage
export function saveAuthData(data) {
  localStorage.setItem("authData", JSON.stringify(data));
}

// Get auth data from localStorage
export function getAuthData() {
  if (typeof window === "undefined") {
    return null; // ⛔ Prevents SSR crash
  }
  const storedData = localStorage.getItem("authData");
  return storedData ? JSON.parse(storedData) : null;
}

// Remove auth data from localStorage (logout)
export function clearAuthData() {
  localStorage.removeItem("authData");
}
