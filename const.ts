import { ToastOptions } from "react-toastify";

export type TFilterHuman = "All" | "Male" | "Female";
export type THuman = "Female" | "Male";
export type TVoiceCategories =
  | "All"
  | "Happy"
  | "Sad"
  | "Angry"
  | "Excited"
  | "Calm"
  | "Fearful"
  | "Surprised"
  | "Disgusted"
  | "Confident"
  | "Neutral";

export const VoiceOverCategories: Array<TVoiceCategories> = [
  "Happy",
  "Sad",
  "Angry",
  "Excited",
  "Calm",
  "Fearful",
  "Surprised",
  "Disgusted",
  "Confident",
  "Neutral",
];

export interface ILang {
  lang: string;
  code: string;
}
export const LanguagesCategories: Array<ILang> = [
  { lang: "AR", code: "LB" },
  { lang: "EN", code: "US" },
  { lang: "FR", code: "FR" },
];

export interface SOUNDCARD {
  lang: string; //  Abriviation
  code: string; //  Code for the FLAG
  language: string; // Language of the VOICE
  human: THuman; // MALE or FEMALE
  name: string; // Name of the TEAM
  category: string; // Category of the VOICE
  audio: string;
  id: string;
}
export type SOUNDCARDS = Array<SOUNDCARD>;
// Generate Dummy Cards

// Generate Date for admin board
export type VOICECATEGORY =
  | "Happy"
  | "Sad"
  | "Angry"
  | "Excited"
  | "Calm"
  | "Fearful"
  | "Surprised"
  | "Disgusted"
  | "Confident"
  | "Neutral";

export type PROGRESS = "Done" | "Pending" | "In Progress" | "Denied";
export type TApprove = "Approved" | "Denied";
export interface Data {
  text: string;
  human: THuman;
  theme: string;
  progress: PROGRESS;
  category: string;
  date: string;
  note: string;
  language: string;
  client: string;
  approved: TApprove;
}
export interface RecieveRequestedText extends Data {
  id: string;
  assignedTo: string;
}
export interface Column {
  id: keyof RecieveRequestedText | "action";
  label: string;
  minWidth?: number;
  width?: number;
  align?: "right" | "center" | "left" | "inherit" | "justify";
  variant?: "body" | "footer" | "head";
  format?: (value: number) => string;
  sortable?: boolean;
}
export type ThemeMode = boolean;
export type TTEAM_VIEWER = "team" | "soundCard";

export type TRequestedText = {
  text: string;
  // human: THuman | null;
  theme: string;
  progress: PROGRESS;
  date: string;
  note: string;
  // language: string | null;
  client: string;
  audio: string;
  audioId: string;
};

// Rregister user to DB
export interface AddUserType {
  user: string;
  email: string;
  password: string;
  isClient: boolean;
}
// to use in UI for CLIENTS
export interface UserType {
  user: string;
  email: string;
  photoURL: string;
}

// Register Team Member to DB
export interface AddTeamMember extends TeamMember {
  user: string;
  email: string;
  password: string;
}

// to use in UI for Team Members
export interface TeamMember {
  user: string;
  email: string;
  isAdmin: boolean;
  isClient: false;
  isTeam: boolean;
  human: THuman;
}

export type TeamType = "Admin" | "Team";

export interface IFilter {
  filterSex: TFilterHuman;
  filterLanguage: ILang;
  filterCategories: TVoiceCategories;
  resetAllFilters: boolean;
}

export interface SNackBar extends ToastOptions {
  message: string;
}

export type TDocKeyView =
  | "TextView"
  | "EventTypeView"
  | "AssignedToView"
  | "NoteView"
  | "AllDocViewer";

export interface ICLIENTS {
  email: string;
  user: string;
}

export type AuthFormType = "Sign In" | "Register Account";
