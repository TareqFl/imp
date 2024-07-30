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

export interface DummyCard {
  lang: string;
  code: string;
  language: string;
  sex: Tsex;
  name: string;
  category: string;
}
export type DummyCards = Array<DummyCard>;
// Generate Dummy Cards
export const generateDummyCards = (): Promise<DummyCards> => {
  return new Promise((resolve) => {
    const dummyCards: DummyCard[] = [];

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
  date:Timestamp;
}


export const requestText = `freestar Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris auctor dictum lectus egestas varius. Nulla at ipsum gravida, blandit risus quis, ultrices quam. Nam elit neque, vehicula sit amet leo et, pharetra placerat tortor. Phasellus eu pretium enim. Curabitur ac ipsum tincidunt, interdum justo eu, mattis nibh. Nam quis lorem quis nibh fringilla aliquam. Interdum et malesuada fames ac ante ipsum primis in faucibus. Quisque lobortis lectus ac felis posuere vestibulum a at nisi. Aenean fermentum dapibus molestie. Morbi ornare augue sed rutrum blandit. Vivamus non sodales orci, vitae rutrum nisi. Maecenas feugiat placerat enim vel posuere. Donec sed ultrices tellus. Sed non ante sem. Curabitur volutpat aliquam lacus, vel viverra metus semper at.`;

export interface UserType {
  user: string;
  email: string;
  isAdmin: boolean;
  isTeam: boolean;
  isClient: boolean;
  password: string;
}
