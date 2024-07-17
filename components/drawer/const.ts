export type TFilterSex = "All" | "Male" | "Female";
export type Tsex = "Female" | "Male"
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


export interface ILang { lang: string; code: string }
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

// Generate Dummy Cards
export const generateDummyCards = (): DummyCard[] => {
  const dummyCards: DummyCard[] = [];

  const getRandomNumber = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const languageMap: { [key: string]: string } = {
    AR: "Arabic",
    EN: "English",
    FR: "French",
  };

  LanguagesCategories.forEach(({ lang, code }) => {
    VoiceOverCategories.forEach((category) => {
      ["Male", "Female"].forEach((sex) => {
        const count = getRandomNumber(1, 5);
        for (let i = 0; i < count; i++) {
          dummyCards.push({
            lang,
            code,
            language: languageMap[lang],
            sex: sex as "Female" | "Male",
            name: `${sex} Voice ${i + 1}`,
            category,
          });
        }
      });
    });
  });

  return dummyCards;
};

export function shuffleArray<T>(array: T[]): T[] {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
