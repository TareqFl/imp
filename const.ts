import { User } from "firebase/auth";
import { Timestamp } from "firebase/firestore";

export type TFilterSex = "All" | "Male" | "Female";
export type Tsex = "Female" | "Male";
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
  sex: Tsex; // MALE or FEMALE
  name: string; // Name of the TEAM
  category: string; // Category of the VOICE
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
          for (const sex of ["Male", "Female"] as const) {
            const count = getRandomNumber(1, 5);
            for (let i = 0; i < count; i++) {
              // Simulate an asynchronous operation with a delay
              await new Promise((resolve) => setTimeout(resolve, 0));
              dummyCards.push({
                lang,
                code,
                language: languageMap[lang],
                sex,
                name: `${sex} Voice ${i + 1}`,
                category,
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
export interface Data {
  client: string;
  language: string;
  text: string;
  category: VOICECATEGORY;
  team: string;
  progress: PROGRESS;
  note: string;
  date: Timestamp;
}

export type ThemeMode = boolean;
export type TTEAM_VIEWER = "team" | "soundCard";

export type AppState = {
  mode: ThemeMode;
  initialShuffle: SOUNDCARDS;
  filteredSoundCards: SOUNDCARDS;
  teamViewer: TTEAM_VIEWER;
  user: User | null;
  requestedText: TRequestedText;
  clientsRequests: Array<Data>;
  team: Array<TeamMember>;
};

export type TRequestedText = {
  text: string;
  team: string;
  theme: string;
  progress: PROGRESS;
  date: Timestamp;
  note: string;
  category: VOICECATEGORY;
  language: string;
  client: string;
};

export interface UserType {
  user: string;
  email: string;
}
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
  sex: Tsex;
}
export interface AddTeamMember {
  user: string;
  email: string;
  password: string;
  isAdmin: boolean;
  isTeam: boolean;
  sex: Tsex;
}

export type TeamType = "Admin" | "Team";
