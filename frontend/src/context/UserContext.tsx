import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

type Gender = "Male" | "Female" | "Others";

export interface UserData {
  id: string;
  username: string;
  gender: Gender;
  channelName: string | null;
  banner: string | null;
  profilePicture: string | null;
  subscriberCount: number;
  description: string | null;
}

interface UserContextValue {
  userData: UserData | null;
  token: string | null;
  setUserSession: (token: string, userData: UserData) => void;
  clearUserSession: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

function isUserData(value: unknown): value is UserData {
  if (typeof value !== "object" || value === null) return false;

  return (
    "id" in value &&
    typeof value.id === "string" &&
    "username" in value &&
    typeof value.username === "string" &&
    "gender" in value &&
    (value.gender === "Male" ||
      value.gender === "Female" ||
      value.gender === "Others") &&
    "channelName" in value &&
    (typeof value.channelName === "string" || value.channelName === null) &&
    "banner" in value &&
    (typeof value.banner === "string" || value.banner === null) &&
    "profilePicture" in value &&
    (typeof value.profilePicture === "string" ||
      value.profilePicture === null) &&
    "subscriberCount" in value &&
    typeof value.subscriberCount === "number" &&
    "description" in value &&
    (typeof value.description === "string" || value.description === null)
  );
}

function loadStoredUserData(): UserData | null {
  const storedUserData = localStorage.getItem("userData");
  if (!storedUserData) return null;

  try {
    const userData: unknown = JSON.parse(storedUserData);
    if (isUserData(userData)) return userData;
    console.error("Stored user data has an invalid format.");
  } catch (error) {
    console.error("Unable to read stored user data:", error);
  }

  localStorage.removeItem("userData");
  return null;
}

export function UserProvider({ children }: PropsWithChildren) {
  const [userData, setUserData] = useState<UserData | null>(loadStoredUserData);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token"),
  );

  const setUserSession = useCallback((newToken: string, newUserData: UserData) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("userId", newUserData.id);
    localStorage.setItem("userData", JSON.stringify(newUserData));
    setToken(newToken);
    setUserData(newUserData);
  }, []);

  const clearUserSession = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userData");
    setToken(null);
    setUserData(null);
  }, []);

  const value = useMemo(
    () => ({ userData, token, setUserSession, clearUserSession }),
    [userData, token, setUserSession, clearUserSession],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUserContext() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used within a UserProvider.");
  }
  return context;
}
