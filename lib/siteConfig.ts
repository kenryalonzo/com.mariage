export const siteConfig = {
  wedding: {
    /** ISO 8601 with timezone (Germany, Delmenhorst) */
    dateIso: "2026-05-02T14:00:00+02:00",
    /** Used in QR codes / tickets */
    eventName: "Mariage de Cedric & Karelle",
  },
  couple: {
    initials: "C & K",
    displayName: "Cedric & Karelle",
  },
  locations: {
    ceremony: {
      mapsUrl:
        "https://www.google.com/maps?q=Rathausplatz+2,+27749+Delmenhorst&hl=fr",
      embedUrl:
        "https://www.google.com/maps?q=Rathausplatz+2,+27749+Delmenhorst&output=embed",
      label: "Rathausplatz 2, 27749 Delmenhorst",
    },
    reception: {
      mapsUrl:
        "https://www.google.com/maps?q=Rathausplatz+2,+27749+Delmenhorst&hl=fr",
      embedUrl:
        "https://www.google.com/maps?q=Rathausplatz+2,+27749+Delmenhorst&output=embed",
      label: "Rathausplatz 2, 27749 Delmenhorst",
    },
  },
  gifts: {
    bankIban: "DE34 2905 0101 0083 4930 49",
    paypalEmail: "Kamsicedric@gmail.com",
  },
} as const;
