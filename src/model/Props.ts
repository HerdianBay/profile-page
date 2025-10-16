import type { UserProfile } from "./User";

export interface ProfileProps {
  user: UserProfile | null;
  loading: boolean;
  fetchUser: () => void;
  sendEmail: () => void;
  makeACall: () => void;
}

export interface ErrorProps {
  fetchUser: () => void;
}
