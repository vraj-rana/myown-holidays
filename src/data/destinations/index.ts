import { DestinationData } from "./types";
import { usaDestinationData } from "./usa";
import { ukDestinationData } from "./uk";
import { canadaDestinationData } from "./canada";
import { australiaDestinationData } from "./australia";
import { chinaDestinationData } from "./china";
import { japanDestinationData } from "./japan";
import { turkeyDestinationData } from "./turkey";
import { brazilDestinationData } from "./brazil";
import { philippinesDestinationData } from "./philippines";
import { vietnamDestinationData } from "./vietnam";
import { bangladeshDestinationData } from "./bangladesh";
import { cyprusDestinationData } from "./cyprus";
import { irelandDestinationData } from "./ireland";
import { taiwanDestinationData } from "./taiwan";
import { allSchengenDestinations } from "./schengenData";
import { allEvisaDestinations } from "./evisaData";
import { allFinal4Destinations } from "./final4Data";

export * from "./types";
export { usaDestinationData } from "./usa";
export { ukDestinationData } from "./uk";
export { canadaDestinationData } from "./canada";
export { australiaDestinationData } from "./australia";
export { chinaDestinationData } from "./china";
export { japanDestinationData } from "./japan";
export { turkeyDestinationData } from "./turkey";
export { brazilDestinationData } from "./brazil";
export { philippinesDestinationData } from "./philippines";
export { vietnamDestinationData } from "./vietnam";
export { bangladeshDestinationData } from "./bangladesh";
export { cyprusDestinationData } from "./cyprus";
export { irelandDestinationData } from "./ireland";
export { taiwanDestinationData } from "./taiwan";
export * from "./schengenData";
export * from "./evisaData";
export * from "./final4Data";

export const destinationsDataMap: Record<string, DestinationData> = {
  // Batch 1: Sticker Visa Destinations
  usa: usaDestinationData,
  "united-states": usaDestinationData,

  uk: ukDestinationData,
  "united-kingdom": ukDestinationData,

  canada: canadaDestinationData,

  china: chinaDestinationData,

  japan: japanDestinationData,

  turkey: turkeyDestinationData,

  brazil: brazilDestinationData,

  philippines: philippinesDestinationData,

  vietnam: vietnamDestinationData,

  bangladesh: bangladeshDestinationData,

  cyprus: cyprusDestinationData,

  ireland: irelandDestinationData,

  taiwan: taiwanDestinationData,

  // Previously created
  australia: australiaDestinationData,
};

// Register all 28 Schengen destinations (Batch 2)
allSchengenDestinations.forEach((item) => {
  destinationsDataMap[item.slug] = item;
  if (item.slug === "europe") {
    destinationsDataMap["europe-schengen"] = item;
    destinationsDataMap["schengen"] = item;
  }
  if (item.slug === "czech-republic") {
    destinationsDataMap["czech"] = item;
  }
});

// Register all 25 e-Visa destinations (Batch 3)
allEvisaDestinations.forEach((item) => {
  destinationsDataMap[item.slug] = item;
  // Aliases for user convenience & compatibility
  if (item.slug === "dubai") {
    destinationsDataMap["uae"] = item;
    destinationsDataMap["dubai-uae"] = item;
  }
  if (item.slug === "sri-lanka") {
    destinationsDataMap["srilanka"] = item;
  }
  if (item.slug === "hong-kong") {
    destinationsDataMap["hongkong"] = item;
  }
  if (item.slug === "saudi-arabia") {
    destinationsDataMap["saudi"] = item;
  }
});

// Register the Final 4 destinations (Batch 4)
allFinal4Destinations.forEach((item) => {
  destinationsDataMap[item.slug] = item;
  if (item.slug === "south-korea") {
    destinationsDataMap["korea"] = item;
  }
});

export function getDestinationData(slug: string): DestinationData | null {
  const normalized = slug.toLowerCase().trim();
  return destinationsDataMap[normalized] || null;
}
