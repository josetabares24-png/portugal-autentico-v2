import type { LiveFreeTour } from "@/types/guruwalk-live";
import englishTours from "../data/english-walking-tours.json" with { type: "json" };
import type {
  GuruWalkDiscoverDestination,
  GuruWalkAvailability,
} from "@/lib/guruwalk-mcp";

type Language = "es" | "en";
type Client = {
  discover(params: {
    destination: string;
    language: Language;
    startDate: string;
    endDate: string;
    page: number;
  }): Promise<GuruWalkDiscoverDestination>;
  availability(params: {
    tourId: number;
    fromDate: string;
    toDate: string;
    language: Language;
  }): Promise<GuruWalkAvailability>;
};

export function isAllowedBookingUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname === "guruwalk.com" ||
        url.hostname.endsWith(".guruwalk.com")) &&
      Boolean(url.searchParams.get("ref"))
    );
  } catch {
    return false;
  }
}

function normalizeTourName(value: string) {
  const cleaned = value
    .replace(
      /^[\s\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D]+/gu,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();

  return cleaned || value.trim();
}

function normalizeImageUrl(value: string | null) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export async function loadLiveTours(
  date: string,
  language: Language,
  client: Client,
): Promise<LiveFreeTour[]> {
  if (language === "en") {
    const results = await Promise.allSettled(
      englishTours.map((tour) =>
        client.availability({
          tourId: tour.id,
          fromDate: date,
          toDate: date,
          language: "en",
        }),
      ),
    );
    // A supplier failure is not evidence that every selected walk is sold out.
    if (results.every((result) => result.status === "rejected")) {
      throw new Error("English tour availability is unavailable");
    }
    return englishTours
      .flatMap((tour, index) => {
        const result = results[index];
        if (result.status !== "fulfilled") return [];
        const slots = confirmedSlots(result.value.dates[date] ?? [], "en");
        if (slots.length === 0) return [];
        return [
          {
            id: tour.id,
            name: tour.name,
            imageUrl: tour.image,
            url: slots[0].url,
            slots,
          },
        ];
      })
      .slice(0, 3);
  }
  const destination = await client.discover({
    destination: "Lisboa",
    language,
    startDate: date,
    endDate: date,
    page: 1,
  });

  // Check a second pair only if the first three walks leave a gap.
  // Never trade a confirmed departure for a higher ranked undated link.
  const products = destination.featured_products
    .filter((product) => isAllowedBookingUrl(product.url))
    .filter((product, index, list) => list.findIndex(p => p.id === product.id) === index)
    .slice(0, 5);
  const confirmed: LiveFreeTour[] = [];
  const alternatives: LiveFreeTour[] = [];
  let failed = false;
  for (let start = 0; start < products.length && confirmed.length < 3; start += 3) {
    const batch = products.slice(start, start + 3);
    const availability = await Promise.allSettled(
      batch.map((product) =>
        client.availability({ tourId: product.id, fromDate: date, toDate: date, language }),
      ),
    );
    for (const [index, product] of batch.entries()) {
      const result = availability[index];
      if (result.status === "rejected") {
        failed = true;
        continue;
      }
      const slots = confirmedSlots(result.value.dates[date] ?? [], language);
      const group = slots.length ? confirmed : alternatives;
      group.push({
        id: product.id,
        name: normalizeTourName(product.name),
        rating: product.rating_out_of_5,
        reviews: product.reviews_count,
        imageUrl: normalizeImageUrl(product.image_url),
        url: product.url,
        slots,
      });
    }
  }
  if (!confirmed.length && failed) throw new Error("Spanish tour availability is unavailable");
  return (confirmed.length ? confirmed : alternatives).slice(0, 3);
}

function confirmedSlots(
  events: GuruWalkAvailability["dates"][string],
  language: Language,
) {
  const seenTimes = new Set<string>();
  return events
    .flatMap((event) => {
      const eventLanguage = (event.language ?? "").trim().toLowerCase();
      const accepted = language === "en"
        ? ["en", "english", "inglés", "ingles"]
        : ["es", "spanish", "español", "espanol", "castellano"];
      if (
        !isAllowedBookingUrl(event.booking_url) ||
        seenTimes.has(event.start_time) ||
        !accepted.includes(eventLanguage)
      ) {
        return [];
      }
      seenTimes.add(event.start_time);
      return [
        {
          eventId: event.event_id,
          time: event.start_time,
          url: event.booking_url,
        },
      ];
    })
    .sort((a, b) => a.time.localeCompare(b.time));
}
