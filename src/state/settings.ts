import type { Progress } from "../data/types";

export type Settings = {
  sfx: boolean;
  music: boolean;
  anim: boolean;
  reduce: boolean;
  nAch: boolean;
  nTurn: boolean;
  nRent: boolean;
  iPrice: boolean;
  iFlag: boolean;
  iName: boolean;
};
export type Profile = { name: string; avatar: string; fav: string };

export const SET0: Settings = {
  sfx: true,
  music: false,
  anim: true,
  reduce: false,
  nAch: true,
  nTurn: true,
  nRent: true,
  iPrice: true,
  iFlag: true,
  iName: true,
};
export const PROF0: Profile = { name: "Traveller", avatar: "rizal", fav: "rizal" };
export const PROG0: Progress = { games: 0, wins: 0, noli: 0, fili: 0, quiz: 0, cal: 0, euro: 0, mag: 0 };
