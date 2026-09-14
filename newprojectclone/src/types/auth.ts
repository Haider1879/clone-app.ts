export interface AppUser {
  name: string;
  username: string;
  email: string;
}

export interface SignupPayload {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}
