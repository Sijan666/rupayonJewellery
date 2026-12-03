"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/ToastProvider";

const AuthContext = createContext(null);
const USERS_STORAGE_KEY = "rupayon-users";
const SESSION_STORAGE_KEY = "rupayon-auth-session";
const PASSWORD_ITERATIONS = 120000;

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function createId() {
  return globalThis.crypto.randomUUID();
}

function toHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fromHex(value) {
  return new Uint8Array(value.match(/.{2}/g).map((part) => Number.parseInt(part, 16)));
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure password storage is unavailable in this browser.");
  }

  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await globalThis.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: fromHex(salt),
      iterations: PASSWORD_ITERATIONS,
      hash: "SHA-256",
    },
    key,
    256,
  );
  return toHex(new Uint8Array(bits));
}

function createSalt() {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  return toHex(bytes);
}

function getPublicUser(user) {
  if (!user) {
    return null;
  }
  const { passwordHash, passwordSalt, ...publicUser } = user;
  return publicUser;
}

function validateProfile({ name, email, phone }) {
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    throw new Error("Enter your name using 2–100 characters.");
  }
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    throw new Error("Enter a valid email address.");
  }
  if (
    typeof phone !== "string" ||
    !/^[+]?[\d\s()-]{7,30}$/.test(phone.trim())
  ) {
    throw new Error("Enter a valid phone number.");
  }
}

function normalizeAddress(address, existing = {}) {
  const next = {
    ...existing,
    label: typeof address.label === "string" ? address.label.trim() : "",
    name: typeof address.name === "string" ? address.name.trim() : "",
    phone: typeof address.phone === "string" ? address.phone.trim() : "",
    address: typeof address.address === "string" ? address.address.trim() : "",
    deliveryZone:
      address.deliveryZone === "outsideDhaka" ? "outsideDhaka" : "insideDhaka",
    isDefault: Boolean(address.isDefault),
  };
  if (!next.label || next.label.length > 40) {
    throw new Error("Give this address a label (up to 40 characters).");
  }
  if (!next.name || next.name.length > 100) {
    throw new Error("Enter the recipient’s name.");
  }
  if (!/^[+]?[\d\s()-]{7,30}$/.test(next.phone)) {
    throw new Error("Enter a valid phone number.");
  }
  if (next.address.length < 8 || next.address.length > 500) {
    throw new Error("Enter an address using 8–500 characters.");
  }
  return next;
}

export function AuthProvider({ children }) {
  const router = useRouter();
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      try {
        const savedUsers = window.localStorage.getItem(USERS_STORAGE_KEY);
        const savedSession = window.localStorage.getItem(SESSION_STORAGE_KEY);
        const parsedUsers = savedUsers ? JSON.parse(savedUsers) : [];
        if (!Array.isArray(parsedUsers)) {
          throw new Error("Saved account data must be an array.");
        }
        const validUsers = parsedUsers.filter(
          (entry) =>
            entry &&
            typeof entry.id === "string" &&
            typeof entry.email === "string" &&
            typeof entry.passwordHash === "string" &&
            typeof entry.passwordSalt === "string" &&
            Array.isArray(entry.addresses),
        );
        if (validUsers.length !== parsedUsers.length) {
          console.error("Saved account data contains invalid entries.");
        }
        setUsers(validUsers);
        setCurrentUserId(
          validUsers.some((entry) => entry.id === savedSession)
            ? savedSession
            : "",
        );
      } catch (error) {
        console.error("Could not restore account data from browser storage.", error);
        try {
          window.localStorage.removeItem(USERS_STORAGE_KEY);
          window.localStorage.removeItem(SESSION_STORAGE_KEY);
        } catch (storageError) {
          console.error("Could not clear invalid account data.", storageError);
        }
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const user = useMemo(
    () => getPublicUser(users.find((entry) => entry.id === currentUserId)),
    [users, currentUserId],
  );

  const saveUsers = useCallback((nextUsers) => {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
    setUsers(nextUsers);
  }, []);

  const register = useCallback(
    async ({ name, email, phone, password }) => {
      validateProfile({ name, email, phone });
      if (typeof password !== "string" || password.length < 8) {
        throw new Error("Use a password with at least 8 characters.");
      }
      const normalizedEmail = normalizeEmail(email);
      if (users.some((entry) => normalizeEmail(entry.email) === normalizedEmail)) {
        throw new Error("An account already exists with this email address.");
      }

      const passwordSalt = createSalt();
      const passwordHash = await hashPassword(password, passwordSalt);
      const newUser = {
        id: createId(),
        name: name.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        passwordSalt,
        passwordHash,
        addresses: [],
        createdAt: new Date().toISOString(),
      };
      const nextUsers = [...users, newUser];
      window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
      window.localStorage.setItem(SESSION_STORAGE_KEY, newUser.id);
      setUsers(nextUsers);
      setCurrentUserId(newUser.id);
      showToast({
        title: "Account created",
        description: `Welcome to Rupayon, ${newUser.name}.`,
        variant: "default",
      });
      return getPublicUser(newUser);
    },
    [showToast, users],
  );

  const login = useCallback(
    async ({ email, password }) => {
      const normalizedEmail =
        typeof email === "string" ? normalizeEmail(email) : "";
      const matchedUser = users.find(
        (entry) => normalizeEmail(entry.email) === normalizedEmail,
      );
      if (!matchedUser || typeof password !== "string") {
        throw new Error("The email or password you entered is incorrect.");
      }
      const submittedHash = await hashPassword(password, matchedUser.passwordSalt);
      if (submittedHash !== matchedUser.passwordHash) {
        throw new Error("The email or password you entered is incorrect.");
      }

      window.localStorage.setItem(SESSION_STORAGE_KEY, matchedUser.id);
      setCurrentUserId(matchedUser.id);
      showToast({
        title: "Signed in",
        description: `Welcome back, ${matchedUser.name}.`,
        variant: "default",
      });
      return getPublicUser(matchedUser);
    },
    [showToast, users],
  );

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
      setCurrentUserId("");
      showToast({ title: "You have signed out", variant: "default" });
    } catch (error) {
      console.error("Could not clear the signed-in account from storage.", error);
      showToast({
        title: "Could not sign out",
        description: "Please check your browser storage settings and try again.",
        variant: "error",
      });
    }
  }, [showToast]);

  const updateProfile = useCallback(
    (profile) => {
      if (!user) {
        throw new Error("Sign in to update your profile.");
      }
      validateProfile(profile);
      const email = normalizeEmail(profile.email);
      if (
        users.some(
          (entry) =>
            entry.id !== user.id && normalizeEmail(entry.email) === email,
        )
      ) {
        throw new Error("An account already exists with this email address.");
      }
      const nextUsers = users.map((entry) =>
        entry.id === user.id
          ? {
              ...entry,
              name: profile.name.trim(),
              email,
              phone: profile.phone.trim(),
            }
          : entry,
      );
      saveUsers(nextUsers);
      showToast({ title: "Profile updated", variant: "default" });
    },
    [saveUsers, showToast, user, users],
  );

  const changePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      const currentUser = users.find((entry) => entry.id === currentUserId);
      if (!currentUser) {
        throw new Error("Sign in to change your password.");
      }
      if (
        typeof newPassword !== "string" ||
        newPassword.length < 8 ||
        newPassword.length > 128
      ) {
        throw new Error("Use a new password with 8–128 characters.");
      }
      const currentHash = await hashPassword(
        currentPassword,
        currentUser.passwordSalt,
      );
      if (currentHash !== currentUser.passwordHash) {
        throw new Error("Your current password is incorrect.");
      }
      const passwordSalt = createSalt();
      const passwordHash = await hashPassword(newPassword, passwordSalt);
      const nextUsers = users.map((entry) =>
        entry.id === currentUserId
          ? { ...entry, passwordSalt, passwordHash }
          : entry,
      );
      saveUsers(nextUsers);
      showToast({ title: "Password updated", variant: "default" });
    },
    [currentUserId, saveUsers, showToast, users],
  );

  const updateAddresses = useCallback(
    (transform, toastTitle) => {
      if (!user) {
        throw new Error("Sign in to manage saved addresses.");
      }
      const currentUser = users.find((entry) => entry.id === user.id);
      const addresses = transform(currentUser.addresses || []);
      const nextUsers = users.map((entry) =>
        entry.id === user.id ? { ...entry, addresses } : entry,
      );
      saveUsers(nextUsers);
      showToast({ title: toastTitle, variant: "default" });
    },
    [saveUsers, showToast, user, users],
  );

  const addAddress = useCallback(
    (address) => {
      const validated = normalizeAddress(address);
      updateAddresses(
        (addresses) => {
          const nextAddress = {
            ...validated,
            id: createId(),
            isDefault: addresses.length === 0 || validated.isDefault,
          };
          return [
            ...addresses.map((entry) =>
              nextAddress.isDefault ? { ...entry, isDefault: false } : entry,
            ),
            nextAddress,
          ];
        },
        "Address saved",
      );
    },
    [updateAddresses],
  );

  const updateAddress = useCallback(
    (addressId, address) => {
      updateAddresses(
        (addresses) => {
          if (!addresses.some((entry) => entry.id === addressId)) {
            throw new Error("That saved address could not be found.");
          }
          const validated = normalizeAddress(
            address,
            addresses.find((entry) => entry.id === addressId),
          );
          const currentDefault = addresses.find((entry) => entry.isDefault);
          const nextDefaultId = validated.isDefault
            ? addressId
            : currentDefault?.id === addressId
              ? addresses.find((entry) => entry.id !== addressId)?.id
              : currentDefault?.id || addresses[0]?.id;
          return addresses.map((entry) => ({
            ...entry,
            ...(entry.id === addressId ? validated : {}),
            isDefault: entry.id === nextDefaultId,
          }));
        },
        "Address updated",
      );
    },
    [updateAddresses],
  );

  const deleteAddress = useCallback(
    (addressId) => {
      updateAddresses(
        (addresses) => {
          const removed = addresses.find((entry) => entry.id === addressId);
          if (!removed) {
            throw new Error("That saved address could not be found.");
          }
          const remaining = addresses.filter((entry) => entry.id !== addressId);
          if (removed.isDefault && remaining.length > 0) {
            remaining[0] = { ...remaining[0], isDefault: true };
          }
          return remaining;
        },
        "Address deleted",
      );
    },
    [updateAddresses],
  );

  const setDefaultAddress = useCallback(
    (addressId) => {
      updateAddresses(
        (addresses) => {
          if (!addresses.some((entry) => entry.id === addressId)) {
            throw new Error("That saved address could not be found.");
          }
          return addresses.map((entry) => ({
            ...entry,
            isDefault: entry.id === addressId,
          }));
        },
        "Default address updated",
      );
    },
    [updateAddresses],
  );

  const openAuthPage = useCallback(
    ({ tab = "signin", redirectTo = "/account" } = {}) => {
      const path = tab === "register" ? "/signup" : "/login";
      const redirect =
        typeof redirectTo === "string" &&
        redirectTo.startsWith("/") &&
        !redirectTo.startsWith("//")
          ? redirectTo
          : "/account";
      const query = new URLSearchParams({ redirect });
      router.push(`${path}?${query.toString()}`);
    },
    [router],
  );

  const requestSignInForCheckout = useCallback(
    ({ redirectTo = "/checkout", tab = "signin" } = {}) => {
      if (user) {
        return true;
      }
      if (!isHydrated) {
        return false;
      }
      showToast({
        title: "Please sign in or create an account to purchase",
        variant: "error",
      });
      openAuthPage({ tab, redirectTo });
      return false;
    },
    [isHydrated, openAuthPage, showToast, user],
  );

  const value = {
    user,
    users: users.map(getPublicUser),
    addresses: user?.addresses || [],
    isHydrated,
    register,
    login,
    logout,
    updateProfile,
    changePassword,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    openAuthPage,
    requestSignInForCheckout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return auth;
}
