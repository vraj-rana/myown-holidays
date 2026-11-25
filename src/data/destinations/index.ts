import { DestinationData } from "./types";

export * from "./types";

const individualSlugs: Record<string, string> = {
  usa: "usa",
  "united-states": "usa",
  uk: "uk",
  "united-kingdom": "uk",
  canada: "canada",
  australia: "australia",
  china: "china",
  japan: "japan",
  turkey: "turkey",
  brazil: "brazil",
  philippines: "philippines",
  vietnam: "vietnam",
  bangladesh: "bangladesh",
  cyprus: "cyprus",
  ireland: "ireland",
  taiwan: "taiwan",
};

const schengenSlugs = new Set([
  "europe",
  "europe-schengen",
  "schengen",
  "switzerland",
  "france",
  "germany",
  "italy",
  "netherlands",
  "portugal",
  "poland",
  "austria",
  "spain",
  "hungary",
  "belgium",
  "bulgaria",
  "croatia",
  "denmark",
  "greece",
  "estonia",
  "finland",
  "latvia",
  "luxembourg",
  "malta",
  "romania",
  "sweden",
  "norway",
  "iceland",
  "liechtenstein",
  "czech-republic",
  "czech",
  "lithuania",
]);

const evisaSlugs = new Set([
  "dubai",
  "uae",
  "dubai-uae",
  "singapore",
  "malaysia",
  "thailand",
  "indonesia",
  "azerbaijan",
  "georgia",
  "russia",
  "sri-lanka",
  "srilanka",
  "egypt",
  "kenya",
  "oman",
  "kazakhstan",
  "uzbekistan",
  "morocco",
  "cambodia",
  "armenia",
  "hong-kong",
  "hongkong",
  "bahrain",
  "qatar",
  "kuwait",
  "saudi-arabia",
  "saudi",
  "jordan",
  "kyrgyzstan",
  "tajikistan",
]);

const final4Slugs = new Set(["new-zealand", "south-africa", "south-korea", "korea", "colombia"]);

const aliasSlugs = new Set([
  "united-states",
  "united-kingdom",
  "europe-schengen",
  "schengen",
  "czech",
  "uae",
  "dubai-uae",
  "srilanka",
  "hongkong",
  "saudi",
  "korea",
]);

export function getDestinationRoutes(): Array<{ path: string; isAlias: boolean }> {
  const allSlugs = new Set([
    ...Object.keys(individualSlugs),
    ...schengenSlugs,
    ...evisaSlugs,
    ...final4Slugs,
  ]);
  return Array.from(allSlugs)
    .sort()
    .map((slug) => ({
      path: `/visa/${slug}`,
      isAlias: aliasSlugs.has(slug),
    }));
}

export async function getDestinationData(slug: string): Promise<DestinationData | null> {
  const normalized = slug.toLowerCase().trim();

  if (individualSlugs[normalized]) {
    switch (individualSlugs[normalized]) {
      case "usa":
        return (await import("./usa")).usaDestinationData;
      case "uk":
        return (await import("./uk")).ukDestinationData;
      case "canada":
        return (await import("./canada")).canadaDestinationData;
      case "australia":
        return (await import("./australia")).australiaDestinationData;
      case "china":
        return (await import("./china")).chinaDestinationData;
      case "japan":
        return (await import("./japan")).japanDestinationData;
      case "turkey":
        return (await import("./turkey")).turkeyDestinationData;
      case "brazil":
        return (await import("./brazil")).brazilDestinationData;
      case "philippines":
        return (await import("./philippines")).philippinesDestinationData;
      case "vietnam":
        return (await import("./vietnam")).vietnamDestinationData;
      case "bangladesh":
        return (await import("./bangladesh")).bangladeshDestinationData;
      case "cyprus":
        return (await import("./cyprus")).cyprusDestinationData;
      case "ireland":
        return (await import("./ireland")).irelandDestinationData;
      case "taiwan":
        return (await import("./taiwan")).taiwanDestinationData;
    }
  }

  if (schengenSlugs.has(normalized)) {
    const { allSchengenDestinations } = await import("./schengenData");
    for (const item of allSchengenDestinations) {
      if (item.slug === normalized) return item;
      if (
        (normalized === "europe-schengen" || normalized === "schengen") &&
        item.slug === "europe"
      ) {
        return item;
      }
      if (normalized === "czech" && item.slug === "czech-republic") {
        return item;
      }
    }
  }

  if (evisaSlugs.has(normalized)) {
    const { allEvisaDestinations } = await import("./evisaData");
    for (const item of allEvisaDestinations) {
      if (item.slug === normalized) return item;
      if ((normalized === "uae" || normalized === "dubai-uae") && item.slug === "dubai") {
        return item;
      }
      if (normalized === "srilanka" && item.slug === "sri-lanka") {
        return item;
      }
      if (normalized === "hongkong" && item.slug === "hong-kong") {
        return item;
      }
      if (normalized === "saudi" && item.slug === "saudi-arabia") {
        return item;
      }
    }
  }

  if (final4Slugs.has(normalized)) {
    const { allFinal4Destinations } = await import("./final4Data");
    for (const item of allFinal4Destinations) {
      if (item.slug === normalized) return item;
      if (normalized === "korea" && item.slug === "south-korea") {
        return item;
      }
    }
  }

  return null;
}
