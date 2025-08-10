import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      name: "angie Darwish",
      code: "0",
    },

    {
      name: "faten Kamand",
      code: "1",
    },
    {
      name: "iman Kharfan",

      code: "2",
    },
    {
      name: "meyan Demshkeye",

      code: "3",
    },

    {
      name: "roula Akkad",

      code: "4",
    },
    {
      name: "roula Mikdashi",

      code: "5",
    },

    {
      name: "ruba Birjawi",

      code: "6",
    },

    {
      name: "siba Alkaisy",
      code: "7",
    },
    {
      name: "ahed Moubada",
      code: "8",
    },

    {
      name: "amer Ayyoub",
      code: "9",
    },
    {
      name: "hadi Ousaily",
      code: "100",
    },
    {
      name: "husam Mneimne",
      code: "110",
    },
    {
      name: "ibrahim Harbali",
      code: "120",
    },
    {
      name: "ibrahim Sidani",
      code: "130",
    },
    {
      name: "khoudor AlKurdi",
      code: "140",
    },
    {
      name: "muhammad AbedulMalek",
      code: "150",
    },
    {
      name: "tawfic Shehab",
      code: "160",
    },
  ]);
}
