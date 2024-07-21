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
type VOICECATEGORY =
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

export interface Data {
  client: string;
  language: string;
  text: string;
  type: "AI" | "Human";
  category: VOICECATEGORY;
  team: "AI" | string;
  progress: "Done" | "Pending" | "In Progress" | "Denied";
  note: string;
  date: number;
}

export function genData(
  client: string,
  language: string,
  text: string,
  type: "AI" | "Human",
  category: VOICECATEGORY,
  team: "AI" | string,
  progress: "Done" | "Pending" | "Denied" | "In Progress",
  note: string,
  date: number = Date.now()
): Data {
  return {
    client,
    language,
    text,
    type,
    category,
    team: type === "AI" ? "AI" : team,
    progress,
    note,
    date,
  };
}

export const rows = [
  genData(
    "John111",
    "IN",
    "Sample Text 1",
    "Human",
    "Happy",
    "Marwa",
    "Pending",
    "Reason 1",
    Date.now()
  ),
  genData(
    "Ahmad4324",
    "CN",
    "Sample Text 2",
    "Human",
    "Sad",
    "Hussein",
    "Done",
    "Reason 2",
    Date.now()
  ),
  genData(
    "Mustafa",
    "IT",
    "Sample Text 3",
    "Human",
    "Angry",
    "Marwa",
    "Denied",
    "Reason 3",
    Date.now()
  ),
  genData(
    "Khalid",
    "US",
    "Sample Text 4",
    "Human",
    "Excited",
    "Sara",
    "In Progress",
    "Reason 4",
    Date.now()
  ),
  genData(
    "Abu Ali",
    "CA",
    "Sample Text 5",
    "Human",
    "Calm",
    "Khalid",
    "Done",
    "Reason 5",
    Date.now()
  ),
  genData(
    "Gharib",
    "AU",
    "Sample Text 6",
    "Human",
    "Fearful",
    "Bilal",
    "Denied",
    "Reason 6",
    Date.now()
  ),
  genData(
    "Hussein",
    "DE",
    "Sample Text 7",
    "Human",
    "Surprised",
    "Ahmad",
    "In Progress",
    "Reason 7",
    Date.now()
  ),
  genData(
    "Muhammad",
    "IE",
    "Sample Text 8",
    "Human",
    "Disgusted",
    "Human",
    "Done",
    "Reason 8",
    Date.now()
  ),
  genData(
    "Sara",
    "MX",
    "Sample Text 9",
    "Human",
    "Confident",
    "Sara",
    "Denied",
    "Reason 9",
    Date.now()
  ),
  genData(
    "Fatima",
    "JP",
    "Sample Text 10",
    "Human",
    "Neutral",
    "Sara",
    "Pending",
    "Reason 10",
    Date.now()
  ),
  genData(
    "Lara",
    "FR",
    "Sample Text 11",
    "Human",
    "Happy",
    "Sara",
    "Done",
    "Reason 11",
    Date.now()
  ),
  genData(
    "Lorence",
    "GB",
    "Sample Text 12",
    "Human",
    "Sad",
    "Khalid",
    "Denied",
    "Reason 12",
    Date.now()
  ),
  genData(
    "Sara_213",
    "RU",
    "Sample Text 13",
    "Human",
    "Angry",
    "Mustapha",
    "Pending",
    "Reason 13",
    Date.now()
  ),
  genData(
    "Zeinab_mlb",
    "NG",
    "Sample Text 14",
    "Human",
    "Excited",
    "Sara",
    "Done",
    "Reason 14",
    Date.now()
  ),
  genData(
    "Khalid93",
    "BR",
    "Sample Text 15",
    "Human",
    "Calm",
    "Hiba",
    "Denied",
    "Reason 15",
    Date.now()
  ),
];
