export const USERS_STORAGE_KEY = "shonkhonil-users";
export const SESSION_STORAGE_KEY = "shonkhonil-account";

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function normalizePhone(phone) {
  const value = String(phone || "").replace(/[\s-]/g, "");

  if (/^(?:\+?8801)[3-9]\d{8}$/.test(value)) {
    return value.replace(/^\+?880/, "0");
  }

  return value;
}

function dispatchAuthChange() {
  window.dispatchEvent(new Event("shonkhonil-auth-change"));
}

export function getUsers() {
  try {
    const value = window.localStorage.getItem(USERS_STORAGE_KEY);
    const users = value ? JSON.parse(value) : [];
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  try {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    return true;
  } catch {
    return false;
  }
}

function toSession(user) {
  const { password, ...session } = user;
  return session;
}

function setSession(user) {
  try {
    window.localStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify(toSession(user)),
    );
    dispatchAuthChange();
    return true;
  } catch {
    return false;
  }
}

export function registerUser(input) {
  const users = getUsers();
  const email = normalizeEmail(input.email);
  const phone = normalizePhone(input.phone);

  if (users.some((user) => normalizeEmail(user.email) === email)) {
    return {
      ok: false,
      field: "email",
      message: "An account with this email address already exists.",
    };
  }

  if (users.some((user) => normalizePhone(user.phone) === phone)) {
    return {
      ok: false,
      field: "phone",
      message: "An account with this phone number already exists.",
    };
  }

  const user = {
    id: globalThis.crypto?.randomUUID?.() || `user-${Date.now()}`,
    fullName: input.fullName.trim(),
    email,
    phone,
    password: input.password,
    dateOfBirth: input.dateOfBirth || "",
    preferredSize: input.preferredSize || "",
    createdAt: new Date().toISOString(),
  };

  if (!saveUsers([...users, user]) || !setSession(user)) {
    return { ok: false, field: "form" };
  }

  return { ok: true, user: toSession(user) };
}

export function authenticateUser(identifier, password) {
  const value = String(identifier || "").trim();
  const email = normalizeEmail(value);
  const phone = normalizePhone(value);
  const user = getUsers().find(
    (entry) =>
      normalizeEmail(entry.email) === email ||
      normalizePhone(entry.phone) === phone,
  );

  if (!user) {
    return { ok: false, reason: "missing" };
  }

  if (user.password !== password) {
    return { ok: false, reason: "password" };
  }

  if (!setSession(user)) {
    return { ok: false, reason: "storage" };
  }

  return { ok: true, user: toSession(user) };
}

export function getCurrentSession() {
  try {
    const value = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

export function getPostAuthRedirect() {
  try {
    const requestedPath = new URLSearchParams(window.location.search).get(
      "redirect",
    );

    if (
      !requestedPath ||
      !requestedPath.startsWith("/") ||
      requestedPath.startsWith("//") ||
      requestedPath.includes("\\")
    ) {
      return "/profile";
    }

    const destination = new URL(requestedPath, window.location.origin);
    if (destination.origin !== window.location.origin) {
      return "/profile";
    }

    return `${destination.pathname}${destination.search}${destination.hash}`;
  } catch {
    return "/profile";
  }
}

export function findUser(identifier) {
  const value = String(identifier || "").trim();
  const email = normalizeEmail(value);
  const phone = normalizePhone(value);
  return getUsers().find(
    (user) =>
      normalizeEmail(user.email) === email ||
      normalizePhone(user.phone) === phone,
  ) || null;
}

export function resetPasswordForUser(identifier, newPassword) {
  const user = findUser(identifier);
  if (!user) {
    return { ok: false, reason: "missing" };
  }

  const users = getUsers();
  const index = users.findIndex((entry) => entry.id === user.id);
  if (index < 0) {
    return { ok: false, reason: "missing" };
  }

  const updatedUser = { ...users[index], password: newPassword };
  users[index] = updatedUser;

  if (!saveUsers(users) || !setSession(updatedUser)) {
    return { ok: false, reason: "storage" };
  }

  return { ok: true, user: toSession(updatedUser) };
}

export function updateCurrentUserProfile(updates) {
  const session = getCurrentSession();
  if (!session) return { ok: false, reason: "session" };

  const users = getUsers();
  const index = users.findIndex((user) => user.id === session.id);
  if (index < 0) return { ok: false, reason: "session" };

  const email = normalizeEmail(updates.email);
  const phone = normalizePhone(updates.phone);
  const duplicate = users.some(
    (user) =>
      user.id !== session.id &&
      (normalizeEmail(user.email) === email ||
        normalizePhone(user.phone) === phone),
  );
  if (duplicate) return { ok: false, reason: "duplicate" };

  const updatedUser = { ...users[index], ...updates, email, phone };
  users[index] = updatedUser;
  if (!saveUsers(users) || !setSession(updatedUser)) {
    return { ok: false, reason: "storage" };
  }

  return { ok: true, user: toSession(updatedUser) };
}

export function updateCurrentUserPassword(currentPassword, newPassword) {
  const session = getCurrentSession();
  if (!session) return { ok: false, reason: "session" };

  const users = getUsers();
  const index = users.findIndex((user) => user.id === session.id);
  if (index < 0) return { ok: false, reason: "session" };
  if (users[index].password !== currentPassword) {
    return { ok: false, reason: "password" };
  }

  users[index] = { ...users[index], password: newPassword };
  if (!saveUsers(users) || !setSession(users[index])) {
    return { ok: false, reason: "storage" };
  }

  return { ok: true };
}

export function signOutUser() {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    dispatchAuthChange();
    return true;
  } catch {
    return false;
  }
}
