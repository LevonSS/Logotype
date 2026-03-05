import { MenuItem } from "../types";

export const API_URL = "https://cloud.codesupply.co/endpoint/react/data.json";

export const TRANSITION_DELAY = 200;

export const menuData: MenuItem[] = [
  {
    title: "Demos",
    id: "demos",
    subMenu: [],
  },
  {
    title: "Post",
    id: "post",
    subMenu: [
      { title: "Post Header" },
      { title: "Post Layout" },
      { title: "Share Buttons" },
      { title: "Gallery Post" },
      { title: "Video Post" },
    ],
  },
  {
    title: "Features",
    id: "features",
    subMenu: [],
  },
  {
    title: "Categories",
    id: "categories",
    subMenu: [],
  },
  {
    title: "Shop",
    id: "shop",
    subMenu: [],
  },
  {
    title: "Buy Now",
    id: "buynow",
  },
];
