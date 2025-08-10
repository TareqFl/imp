// const phone = "96171535403";
const phone = "9613740262";
export const maxMessageLength = 850;
export const contactUs = () => {
  const message = `Hello, can I get more information about your services?`;
  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/${phone}?text=${encodedMsg}`;

  window.open(waUrl, "_blank");
};

export const requestVoiceOver = (
  voices: string,
  text: string
) => {


  const message = `Voice Demo: ${voices}\n${text}`;
  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/${phone}?text=${encodedMsg}`;
  window.open(waUrl, "_blank");
};
interface VoiceOver {
  name: string;
  src: string[];
  sex: "Male" | "Female";
}
export const voice: VoiceOver[] = [
  {
    name: "angieDarwish",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/angieDarwish/A03.mp3",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/angieDarwish/A12.mp3",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/angieDarwish/E03.mp3",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/angieDarwish/E12.mp3",
    ],
    sex: "Female",
  },
  {
    name: "fatenKamand",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/fatenKamand/nidaaAlmarifa.mp3",
    ],
    sex: "Female",
  },
  {
    name: "imanKharfan",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/imanKharfan/shakalsobhoatmanalzalam.wav",
    ],
    sex: "Female",
  },
  {
    name: "meyanDemshkeye",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/meyanDemshkeye/mamals.wav",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/meyanDemshkeye/weAreUpdatingMauenDemachkyeh.wav",
    ],
    sex: "Female",
  },
  {
    name: "roulaAkkad",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/roulaAkkad/sadkoRolaAkkadTest.wav",
    ],
    sex: "Female",
  },
  {
    name: "roulaMikdashi",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/roulaMikdashi/ad.wav",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/roulaMikdashi/hasanAlKawas.mp3",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/roulaMikdashi/ilalZawjain015.mp3",
    ],
    sex: "Female",
  },
  {
    name: "rubaBirjawi",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/rubaBirjawi/eng.wav",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/rubaBirjawi/hazoura.wav",
    ],
    sex: "Female",
  },
  {
    name: "sibaAlkaisy",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/sibaAlkaisy/sibaAlkaysi-GU.wav",
    ],
    sex: "Female",
  },
  // Males Section
    {
    name: "ahedMoubada",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/ahedMoubada/arabic.wav",
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/ahedMoubada/forSmartNet.wav",
    ],
    sex: "Male",
  },
    {
    name: "amerAyyoub",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/amerAyyoub/amerAyyoub.wav",
    ],
    sex: "Male",
  },
    {
    name: "hadiOusaily",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/hadiOusaily/hadiOusaily.wav",
    ],
    sex: "Male",
  },
    {
    name: "husamMneimne",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/husamMneimne/nidaafm.wav",
    ],
    sex: "Male",
  },
    {
    name: "ibrahimHarbali",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/ibrahimHarbali/okayAD.wav",
    ],
    sex: "Male",
  },
    {
    name: "ibrahimSidani",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/ibrahimSidani/tafakaro.mp3",
    ],
    sex: "Male",
  },
    {
    name: "khoudorAlKurdi",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/khoudorAlKurdi/khoudor.wav",
    ],
    sex: "Male",
  },
    {
    name: "muhammadAbedulMalek",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/muhammadAbedulMalek/muhammadAbedulMalek.wav",
    ],
    sex: "Male",
  },
    {
    name: "tawficShehab",
    src: [
      "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/tawficShehab/sponsor.wav",
    ],
    sex: "Male",
  },
];
