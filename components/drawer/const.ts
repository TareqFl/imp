export const VoiceOverCategories = [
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

export const LanguagesCategories: Array<{ lang: string; code: string }> = [
  { lang: "AR", code: "LB" },
  { lang: "EN", code: "US" },
  { lang: "FR", code: "FR" },
];

export interface DummyCard {
  lang: string;
  code: string;
  language: string;
  sex: "Female" | "Male";
  name: string;
  category: string;
}

export const generateDummyCards = (): DummyCard[] => {
  const dummyCards: DummyCard[] = [];
  
  const getRandomNumber = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
  
  const languageMap: { [key: string]: string } = {
    AR: "Arabic",
    EN: "English",
    FR: "French"
  };

  LanguagesCategories.forEach(({ lang, code }) => {
    VoiceOverCategories.forEach(category => {
      ["Male", "Female"].forEach(sex => {
        const count = getRandomNumber(1, 5); // Generate between 1 and 5 cards per sex per category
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

