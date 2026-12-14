import type { StaticImageData } from "next/image";
import clock from "@/public/images/icons/clock.jpg";
import crew from "@/public/images/icons/crew.jpg";
import home from "@/public/images/icons/home.jpg";
import label from "@/public/images/icons/label.jpg";
import load from "@/public/images/icons/load.jpg";
import office from "@/public/images/icons/office.jpg";
import pack from "@/public/images/icons/pack.jpg";
import road from "@/public/images/icons/road.jpg";
import store from "@/public/images/icons/store.jpg";
import tag from "@/public/images/icons/tag.jpg";
import review1 from "@/public/images/review-1.jpg";
import review2 from "@/public/images/review-2.jpg";
import review3 from "@/public/images/review-3.jpg";

// Every text on the home page lives here.
// Anything in [BRACKETS], and everything marked SAMPLE, must be replaced
// with real Box&Go facts before the site goes live.

// SAMPLE phone number
export const phone = { label: "(202) 555-0147", href: "tel:+12025550147" };

export const contact = ["[EMAIL ADDRESS]", "[ADDRESS]", "[OPENING HOURS]"];
export const licenses = ["USDOT [NUMBER]", "MC [NUMBER]"];

export const menu = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#steps" },
  { label: "Moving tips", href: "#tips" },
  { label: "About", href: "#about" },
];

// SAMPLE ratings
export const ratings = [
  { site: "Google", score: "4.9", count: 128 },
  { site: "Yelp", score: "4.8", count: 64 },
] as const;

type IconItem = { icon: StaticImageData; title: string; text: string };

export const reasons: IconItem[] = [
  {
    icon: tag,
    title: "A clear price first",
    text: "Every line is on the estimate. You pay the total you agreed to.",
  },
  {
    icon: crew,
    title: "One crew, start to finish",
    text: "The people who pack your things also carry and place them.",
  },
  {
    icon: label,
    title: "Every box labeled",
    text: "No guessing which box belongs in which room.",
  },
  {
    icon: clock,
    title: "On time",
    text: "We keep to the time you booked, and call ahead if anything changes.",
  },
];

// SAMPLE story
export const story = [
  {
    year: "2018",
    title: "One truck",
    text: "Two friends, one used truck, and weekend moves around Arlington.",
  },
  {
    year: "2020",
    title: "A full crew",
    text: "The first full-time movers join, and packing becomes part of the job.",
  },
  {
    year: "2022",
    title: "Storage and offices",
    text: "We open our own storage and start moving offices after hours.",
  },
  {
    year: "2025",
    title: "Long distance",
    text: "One crew now takes a move from the old door to the new one, in any state.",
  },
];

export const services: (IconItem & { more: string })[] = [
  {
    icon: home,
    title: "Local moving",
    text: "Homes and apartments across town, usually done in a day.",
    more: "Covers for furniture and floors, taking beds and tables apart, and putting them back together.",
  },
  {
    icon: road,
    title: "Long distance",
    text: "One truck and one crew from your old door to the new one.",
    more: "A delivery window agreed in advance, an inventory list, and updates from the road.",
  },
  {
    icon: office,
    title: "Office moving",
    text: "Desks, screens and files moved outside your working hours.",
    more: "A floor plan for the new office, labeled workstations, and evening or weekend slots.",
  },
  {
    icon: load,
    title: "Loading help",
    text: "You have the truck. We bring the hands.",
    more: "Movers for loading, unloading or both, with dollies, straps and blankets.",
  },
  {
    icon: store,
    title: "Storage",
    text: "New place not ready yet? We keep your things until it is.",
    more: "Pickup, an inventory list, and delivery on the day you choose.",
  },
  {
    icon: pack,
    title: "Packing",
    text: "Kitchens, clothes, books and fragile pieces, packed and labeled.",
    more: "Boxes, tape and wrapping brought to you. Unpacking if you want it.",
  },
];

export const steps = [
  {
    title: "Send your addresses",
    text: "Where from, where to and when. It takes about two minutes.",
  },
  {
    title: "Get your estimate",
    text: "You get a price with every item listed.",
  },
  {
    title: "Pick your day",
    text: "Accept it, and your date, time and crew are set.",
  },
  {
    title: "Move in",
    text: "The crew packs, carries and puts things in place.",
  },
];

// SAMPLE city lists
export const areas = [
  {
    name: "Virginia",
    cities: [
      "Alexandria",
      "Arlington",
      "Ashburn",
      "Fairfax",
      "Falls Church",
      "Herndon",
      "Manassas",
      "McLean",
      "Reston",
      "Springfield",
      "Vienna",
      "Woodbridge",
    ],
  },
  {
    name: "Maryland",
    cities: ["Bethesda", "Germantown", "North Bethesda", "Potomac", "Rockville"],
  },
  {
    name: "Washington DC",
    cities: [
      "Adams Morgan",
      "Capitol Hill",
      "Columbia Heights",
      "Dupont Circle",
      "Georgetown",
      "Navy Yard",
      "Petworth",
      "Shaw",
    ],
  },
];

type Review =
  | {
      kind: "video";
      youtubeId: string;
      image: StaticImageData;
      alt: string;
      position: string;
      title: string;
      source: string;
    }
  | { kind: "quote"; text: string; name: string; source: string };

const quote: Review = {
  kind: "quote",
  text: "[CUSTOMER REVIEW, two or three sentences in their own words]",
  name: "[NAME]",
  source: "[CITY], [GOOGLE OR YELP]",
};

// SAMPLE videos: these are other movers' customers. Keep the "Sample video"
// title until they are replaced with Box&Go's own.
export const reviews: Review[] = [
  {
    kind: "video",
    youtubeId: "wTan6RnQhI0",
    image: review1,
    alt: "A customer smiling at the camera on moving day",
    position: "50% 50%",
    title: "Sample video",
    source: "NorthStar Moving on YouTube",
  },
  quote,
  {
    kind: "video",
    youtubeId: "9JmUCbtFu84",
    image: review2,
    alt: "A customer talking about the move in an interview",
    position: "45% 50%",
    title: "Sample video",
    source: "Great Home Movers on YouTube",
  },
  quote,
  {
    kind: "video",
    youtubeId: "2MqxW-_9VyI",
    image: review3,
    alt: "A customer talking to the camera in a garden",
    position: "42% 50%",
    title: "Sample video",
    source: "Metropolis Moving on YouTube",
  },
  quote,
];

export const tips: (IconItem & { more: string })[] = [
  {
    icon: pack,
    title: "What to pack first",
    text: "Start weeks ahead with what you use least.",
    more: "Books, off-season clothes and pictures go first. Leave the kitchen, and one bag per person, for the last day.",
  },
  {
    icon: label,
    title: "How to label boxes",
    text: "So every box lands in the right room.",
    more: "Write the room and two or three items on the side, not the top. You can still read it when the boxes are stacked.",
  },
  {
    icon: road,
    title: "Parking and elevators",
    text: "Sort it out a week before the truck comes.",
    more: "Ask your building to reserve the elevator. Many streets in DC need a permit to hold a space for a moving truck, so check early.",
  },
  {
    icon: tag,
    title: "Moving day checklist",
    text: "What stays with you, and what to check last.",
    more: "Keep keys, papers, chargers and medicine with you. Walk through every room once more before the truck leaves.",
  },
];
