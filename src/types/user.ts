type UserRole = "physician" | "specialist" | "resident" | "nurse" | "admin";

type Specialization =
  | "cardiology"
  | "neurology"
  | "oncology"
  | "pediatrics"
  | "radiology"
  | "surgery"
  | "emergency"
  | "internal"
  | "dermatology"
  | "psychiatry"
  | "orthopedics"
  | "gastroenterology";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  specialization: Specialization;
  hospital: string;
  avatar: string;
  isOnline: boolean;
  yearsOfExperience: number;
  bio: string;
  credentials: string[];
  casesContributed: number;
  discussionsStarted: number;
  reputation: number;
  joinedAt: string;
}

export type { User, UserRole, Specialization };
