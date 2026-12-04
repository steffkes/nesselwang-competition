const eventName = "Fire Trail Allgäu @ Immenstadt";

// TODO: Datum, Ort & Tickets ergänzen, sobald sie feststehen
export const location = "Immenstadt";

export const event = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  "@id": "https://www.fire-trail-allgäu.de/immenstadt",
  superEvent: "https://www.fire-trail-allgäu.de",
  url: "https://www.fire-trail-allgäu.de/immenstadt",
  name: eventName,
  description: "Feuerwehr-Treppen- & Berglauf auf den Mittag in Immenstadt",
  startDate: "2027-05",
  endDate: "2027-05",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  organizer: {
    "@type": "Person",
    name: "Stefan Matheis",
    email: "mailto:stefan.matheis@fire-trail-allgäu.de",
    telephone: "+49 160 970 48 114",
  },
  location: {
    "@type": "Place",
    name: "Immenstadt im Allgäu",
    address: {
      "@type": "PostalAddress",
      postalCode: "87509",
      addressLocality: "Immenstadt im Allgäu",
      addressRegion: "BY",
      addressCountry: "DE",
    },
  },
};

export const formattedDate = "Mai 2027";
