import type { AppUser, LoginPayload, SignupPayload } from "../types/auth";


const USERS_KEY = "forensic_app_users";
const SESSION_KEY = "forensic_app_session";

interface StoredUser extends AppUser {
  password: string;
}

function readUsers(): StoredUser[] {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? (JSON.parse(raw) as StoredUser[]) : [];
}

function writeUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function signup(payload: SignupPayload): Promise<AppUser> {
  const users = readUsers();

  if (users.some((u) => u.username === payload.username)) {
    throw new Error("Username already taken.");
  }
  if (users.some((u) => u.email === payload.email)) {
    throw new Error("Email already registered.");
  }

  const newUser: StoredUser = { ...payload };
  users.push(newUser);
  writeUsers(users);

  const publicUser: AppUser = {
    name: newUser.name,
    username: newUser.username,
    email: newUser.email,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
  return publicUser;
}

export async function login(payload: LoginPayload): Promise<AppUser> {
  const users = readUsers();
  const match = users.find(
    (u) => u.username === payload.username && u.password === payload.password
  );
  if (!match) {
    throw new Error("Invalid username or password.");
  }

  const publicUser: AppUser = {
    name: match.name,
    username: match.username,
    email: match.email,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
  return publicUser;
}

export function logout(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession(): AppUser | null {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? (JSON.parse(raw) as AppUser) : null;
}
