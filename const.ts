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
export const generateDummyCards = (): Promise<SOUNDCARDS> => {
  return new Promise((resolve) => {
    const dummyCards: SOUNDCARD[] = [];

    const getRandomNumber = (min: number, max: number) =>
      Math.floor(Math.random() * (max - min + 1)) + min;

    const languageMap: { [key: string]: string } = {
      AR: "Arabic",
      EN: "English",
      FR: "French",
    };

    (async () => {
      for (const { lang, code } of LanguagesCategories) {
        for (const category of VoiceOverCategories) {
          for (const human of ["Male", "Female"] as const) {
            const count = getRandomNumber(1, 5);
            for (let i = 0; i < count; i++) {
              // Simulate an asynchronous operation with a delay
              await new Promise((resolve) => setTimeout(resolve, 0));
              dummyCards.push({
                lang,
                code,
                language: languageMap[lang],
                human,
                name: `${human} Voice ${i + 1}`,
                category,
                audio: "",
                id: "",
              });
            }
          }
        }
      }
      resolve(dummyCards);
    })();
  });
};

export function shuffleArray<T>(array: T[]): Promise<T[]> {
  return new Promise((resolve) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    resolve(array);
  });
}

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
// to use in UI
export interface UserType {
  user: string;
  email: string;
  photoURL: string;
}

// to register on db
export interface UserProvider {
  user: string;
  email: string;
}
export interface AddUserType {
  user: string;
  email: string;
  password: string;
}

export interface TeamMember {
  user: string;
  email: string;
  isAdmin: boolean;
  isTeam: boolean;
  human: THuman;
}
export interface AddTeamMember {
  user: string;
  email: string;
  password: string;
  isAdmin: boolean;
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
