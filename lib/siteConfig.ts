export const siteConfig = {
  wedding: {
    /** ISO 8601 with timezone */
    dateIso: "2026-08-30T14:00:00+01:00",
    /** Used in QR codes / tickets */
    eventName: "Mariage",
  },
  couple: {
    initials: "M & J",
    displayName: "Nom & Nom",
  },
  locations: {
    ceremony: {
      mapsUrl: "https://maps.google.com",
      label: "Lieu à confirmer",
    },
    reception: {
      mapsUrl: "https://maps.google.com",
      label: "Lieu à confirmer",
    },
  },
} as const;


