import type { WeddingConfig, CouplePerson, WeddingDates, VenueDetail } from '../types/wedding';

export type FamilyVariant = 'mane' | 'dalvi';

export function getFamilyVariant(pathname?: string): FamilyVariant {
  const path =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  return path.toLowerCase().startsWith('/dalvi') ? 'dalvi' : 'mane';
}

const baseSiteUrl = "https://disha-shravan-royal-wedding.vercel.app";
const dalviSiteUrl = `${baseSiteUrl}/dalvi`;
const verifiedMapsDestination =
  "https://www.google.com/maps/dir/?api=1&destination=19.3122856,72.8978805";

const sharedBride: CouplePerson = {
  title: "चि. सौ. कां.",
  name: "Disha",
  marathiName: "दिशा",
  fullName: "Disha",
  traditionalName: "चि. सौ. कां. दिशा",
  role: "Bride",
  marathiRole: "वधू",
  parents: {
    father: "श्री. दिलीप संपतराव माने",
    mother: "सौ. संगीता"
  },
  lineage: "सौ. संगीता व श्री. दिलीप संपतराव माने यांची सुकन्या",
  grandlineage: "कै. संपतराव यशवंतराव माने यांची नात",
  englishLineage: "Beloved daughter of Mrs. Sangeeta and Mr. Dilip Sampatrao Mane.",
  englishGrandlineage: "Granddaughter of the late Sampatrao Yashwantrao Mane."
};

const sharedGroom: CouplePerson = {
  title: "चि.",
  name: "Shravan",
  marathiName: "श्रवण",
  fullName: "Shravan",
  traditionalName: "चि. श्रवण",
  role: "Groom",
  marathiRole: "वर",
  parents: {
    father: "श्री. सुबोध विष्णुपंत दळवी",
    mother: "कै. श्वेता सुबोध दळवी"
  },
  lineage: "श्री. सुबोध विष्णुपंत दळवी व कै. श्वेता सुबोध दळवी यांचे द्वितीय चिरंजीव",
  englishLineage:
    "Second son of Mr. Subodh Vishnupant Dalvi and the late Mrs. Shweta Subodh Dalvi."
};

const sharedDates: WeddingDates = {
  wedding: "2026-12-19T12:40:00+05:30",
  timezone: "Asia/Kolkata",
  displayWeddingDate: "Saturday, 19 December 2026",
  displayShortDate: "19-12-2026",
  muhurat: "12:40 PM IST",
  marathiMuhurat: "दुपारी १२:४० वा.",
  traditionalDate: "मार्गशीर्ष शु. १०, शके १९४८"
};

const sharedVenue: VenueDetail = {
  id: "venue-wedding",
  type: "विवाहस्थळ • Wedding Venue",
  name: "Lemon Tree Hotel, Vasai",
  address:
    "Fountain City Waterpark, 92/B, NH-48, Sasunavghar, Taluka Vasai, District Palghar, Mumbai–Ahmedabad Highway, Maharashtra – 401208, India.",
  mapsUrl: verifiedMapsDestination,
  viewMapUrl: "https://maps.google.com/?q=19.3122856,72.8978805",
  coordinates: {
    lat: 19.3122856,
    lng: 72.8978805
  }
};

const sharedAudio = {
  src: "/assets/audio/mangalam-shlok.mp3",
  title: "Nadaswaram Mangalam",
  loop: true
};

const sharedGaneshaMantra = {
  sanskrit: "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  englishTransliteration:
    "Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||",
  meaning:
    "O Lord Ganesha of curved trunk and the brilliance of a million suns, please make all our auspicious endeavors free of obstacles, always."
};

const sharedSignature = {
  text: "Made with love by Swaraj ❤️",
  authorName: "Swaraj",
  authorUrl: "https://github.com/Swaraj0160"
};

function buildWhatsAppMessage(
  coupleHeading: string,
  inviteUrl: string,
  closingLines: string[]
): string {
  return `🌸 ॥ श्री सिद्धनाथ प्रसन्न ॥ 🌸

💐 *सप्रेम विवाह निमंत्रण* 💐

With immense joy and love, we cordially invite you and your family to celebrate the auspicious wedding of

❤️ *${coupleHeading}* ❤️

📅 *Date:* Saturday, 19 December 2026

🕰️ *शुभमुहूर्त:* 12:40 PM IST

📍 *विवाहस्थळ:*
Lemon Tree Hotel, Fountain City Waterpark, NH-48, Vasai.

💌 *Open our special wedding invitation:*
${inviteUrl}

🗺️ *Venue & Directions:*
${verifiedMapsDestination}

आपण सहकुटुंब उपस्थित राहून वधू-वरास शुभाशीर्वाद द्यावेत, ही मनापासून विनंती.

Your presence and blessings will make our celebration truly complete.

*आपले विनीत,*
${closingLines.join('\n')} 🙏`;
}

const maneWhatsAppText = buildWhatsAppMessage("Disha & Shravan", baseSiteUrl, [
  "*सौ. संगीता व श्री. दिलीप संपतराव माने*",
  "*चि. चैतन्य, चि. सागर व समस्त माने परिवार*"
]);

const dalviWhatsAppText = buildWhatsAppMessage("Shravan & Disha", dalviSiteUrl, [
  "*श्री. सुबोध विष्णुपंत दळवी*",
  "*श्री. क्षितिज सुबोध दळवी*",
  "*सौ. कोमल क्षितिज दळवी*",
  "*व समस्त दळवी परिवार*"
]);

export const maneConfig: WeddingConfig = {
  meta: {
    title: "Disha & Shravan | सप्रेम विवाह निमंत्रण",
    description:
      "With love and blessings, we invite you to celebrate our beautiful new beginning. 19 December 2026 · 12:40 PM IST · Lemon Tree Hotel, Vasai.",
    siteUrl: baseSiteUrl,
    ogImage: "/assets/images/og-image.jpg"
  },

  openingCover: {
    video: "/assets/video/envelope-open.mp4",
    poster: "/assets/images/envelope-poster.jpg",
    tapHint: "Open Invitation",
    monogram: "D&S",
    invitationHeading: "सप्रेम विवाह निमंत्रण"
  },

  audio: sharedAudio,

  couple: {
    order: "bride-first",
    title: "Disha & Shravan",
    subtitle: "Two hearts, two families, one beautiful beginning.",
    monogram: "D&S",
    traditionalTitle: "चि. सौ. कां. दिशा आणि चि. श्रवण",
    divineBlessing: "॥ श्री सिद्धनाथ प्रसन्न ॥",
    invitationHeading: "सप्रेम विवाह निमंत्रण",
    heroImage: "/assets/images/couple-portrait.webp",
    portraitImage: "/assets/images/couple-portrait.webp",
    bride: sharedBride,
    groom: sharedGroom
  },

  dates: sharedDates,

  invocation: {
    divineBlessing: "॥ श्री सिद्धनाथ प्रसन्न ॥",
    invitationHeading: "सप्रेम विवाह निमंत्रण",
    ganeshaMantra: sharedGaneshaMantra,
    blessings: {
      intro: "Two hearts, two families, one beautiful beginning.",
      invitationNote:
        "With the blessings of our families, we warmly invite you and your loved ones to celebrate the beautiful beginning of Disha and Shravan's new journey."
    }
  },

  events: [
    {
      id: "shubhvivaah",
      title: "शुभविवाह",
      subtitle: "WEDDING CEREMONY",
      date: sharedDates.displayWeddingDate,
      time: sharedDates.muhurat,
      secondaryTime: `${sharedDates.marathiMuhurat} • ${sharedDates.traditionalDate}`,
      description:
        "With divine blessings and heartfelt joy, we warmly invite you to grace the sacred wedding ceremony of Disha and Shravan.",
      venueName: sharedVenue.name,
      address: sharedVenue.address,
      mapsUrl: verifiedMapsDestination,
      image: "/assets/images/event-wedding.jpg"
    }
  ],

  venues: [sharedVenue],

  wishes: [
    {
      id: "blessing-main",
      name: "समस्त माने व दळवी परिवार",
      message:
        "May the sacred bond of Disha and Shravan be showered with eternal love, harmony, good health, and boundless prosperity. ॥ शुभमस्तु ॥"
    }
  ],

  reminder: {
    title: "Add to Calendar",
    subtitle: "Your presence and blessings will make our celebration truly complete.",
    instruction:
      "Tap the button below to add the auspicious wedding ceremony to your Google Calendar.",
    calendarEvent: {
      title: "Disha & Shravan — शुभविवाह",
      description:
        "Auspicious Wedding Ceremony of Disha & Shravan (शुभविवाह) at Lemon Tree Hotel, Vasai. Auspicious Muhurat: 12:40 PM IST.",
      location:
        "Lemon Tree Hotel, Fountain City Waterpark, 92/B, NH-48, Sasunavghar, Taluka Vasai, District Palghar, Maharashtra 401208, India",
      startDate: "20261219T124000",
      endDate: "20261219T160000"
    }
  },

  familyInvitation: {
    headline: "Your presence is our most beautiful blessing.",
    subtext:
      "With immense joy and love, we invite you and your family to join us in celebrating the auspicious wedding of Disha and Shravan.",
    subtext2: "Your presence and blessings will make our celebration truly complete.",
    marathiNote:
      "आपण सहकुटुंब उपस्थित राहून वधू-वरास शुभाशीर्वाद द्यावेत, ही मनापासून विनंती.",
    closingHeading: "आपले विनीत,",
    inviters: [
      "सौ. संगीता व श्री. दिलीप संपतराव माने",
      "चि. चैतन्य, चि. सागर व समस्त माने परिवार"
    ],
    traditionalClosing: "॥ शुभमस्तु ॥"
  },

  whatsappShare: {
    text: maneWhatsAppText,
    shareUrl: `https://wa.me/?text=${encodeURIComponent(maneWhatsAppText)}`
  },

  signature: sharedSignature,

  footer: {
    title: "Disha & Shravan",
    date: "19 December 2026",
    creditText: "Made with love by",
    creditLink: "https://github.com/Swaraj0160"
  }
};

export const dalviConfig: WeddingConfig = {
  meta: {
    title: "Shravan & Disha | सप्रेम विवाह निमंत्रण",
    description:
      "With love and blessings, we invite you to celebrate the wedding of Shravan & Disha. 19 December 2026 · 12:40 PM IST · Lemon Tree Hotel, Vasai.",
    siteUrl: dalviSiteUrl,
    ogImage: "/assets/images/og-image-dalvi.jpg"
  },

  openingCover: {
    video: "/assets/video/envelope-open.mp4",
    poster: "/assets/images/envelope-poster.jpg",
    tapHint: "Open Invitation",
    monogram: "S&D",
    invitationHeading: "सप्रेम विवाह निमंत्रण"
  },

  audio: sharedAudio,

  couple: {
    order: "groom-first",
    title: "Shravan & Disha",
    subtitle: "Two hearts, two families, one beautiful beginning.",
    monogram: "S&D",
    traditionalTitle: "चि. श्रवण आणि चि. सौ. कां. दिशा",
    divineBlessing: "॥ श्री सिद्धनाथ प्रसन्न ॥",
    invitationHeading: "सप्रेम विवाह निमंत्रण",
    heroImage: "/assets/images/couple-portrait.webp",
    portraitImage: "/assets/images/couple-portrait.webp",
    bride: sharedBride,
    groom: sharedGroom
  },

  dates: sharedDates,

  invocation: {
    divineBlessing: "॥ श्री सिद्धनाथ प्रसन्न ॥",
    invitationHeading: "सप्रेम विवाह निमंत्रण",
    ganeshaMantra: sharedGaneshaMantra,
    blessings: {
      intro: "Two hearts, two families, one beautiful beginning.",
      invitationNote:
        "With the blessings of our families, we warmly invite you and your loved ones to celebrate the beautiful beginning of Shravan and Disha's new journey."
    }
  },

  events: [
    {
      id: "shubhvivaah",
      title: "शुभविवाह",
      subtitle: "WEDDING CEREMONY",
      date: sharedDates.displayWeddingDate,
      time: sharedDates.muhurat,
      secondaryTime: `${sharedDates.marathiMuhurat} • ${sharedDates.traditionalDate}`,
      description:
        "With divine blessings and heartfelt joy, we warmly invite you to grace the sacred wedding ceremony of Shravan and Disha.",
      venueName: sharedVenue.name,
      address: sharedVenue.address,
      mapsUrl: verifiedMapsDestination,
      image: "/assets/images/event-wedding.jpg"
    }
  ],

  venues: [sharedVenue],

  wishes: [
    {
      id: "blessing-main",
      name: "समस्त दळवी व माने परिवार",
      message:
        "May the sacred bond of Shravan and Disha be showered with eternal love, harmony, good health, and boundless prosperity. ॥ शुभमस्तु ॥"
    }
  ],

  reminder: {
    title: "Add to Calendar",
    subtitle: "Your presence and blessings will make our celebration truly complete.",
    instruction:
      "Tap the button below to add the auspicious wedding ceremony to your Google Calendar.",
    calendarEvent: {
      title: "Shravan & Disha — शुभविवाह",
      description:
        "Auspicious Wedding Ceremony of Shravan & Disha (शुभविवाह) at Lemon Tree Hotel, Vasai. Auspicious Muhurat: 12:40 PM IST.",
      location:
        "Lemon Tree Hotel, Fountain City Waterpark, 92/B, NH-48, Sasunavghar, Taluka Vasai, District Palghar, Maharashtra 401208, India",
      startDate: "20261219T124000",
      endDate: "20261219T160000"
    }
  },

  familyInvitation: {
    headline: "Your presence is our most beautiful blessing.",
    subtext:
      "With immense joy and love, we invite you and your family to join us in celebrating the auspicious wedding of Shravan and Disha.",
    subtext2: "Your presence and blessings will make our celebration truly complete.",
    marathiNote:
      "आपण सहकुटुंब उपस्थित राहून वधू-वरास शुभाशीर्वाद द्यावेत, ही मनापासून विनंती.",
    closingHeading: "आपले विनीत,",
    inviters: [
      "श्री. सुबोध विष्णुपंत दळवी",
      "श्री. क्षितिज सुबोध दळवी",
      "सौ. कोमल क्षितिज दळवी",
      "व समस्त दळवी परिवार"
    ],
    englishInviters: [
      "Mr. Subodh Vishnupant Dalvi",
      "Mr. Kshitij Subodh Dalvi",
      "Mrs. Komal Kshitij Dalvi",
      "The entire Dalvi family"
    ],
    traditionalClosing: "॥ शुभमस्तु ॥"
  },

  whatsappShare: {
    text: dalviWhatsAppText,
    shareUrl: `https://wa.me/?text=${encodeURIComponent(dalviWhatsAppText)}`
  },

  signature: sharedSignature,

  footer: {
    title: "Shravan & Disha",
    date: "19 December 2026",
    creditText: "Made with love by",
    creditLink: "https://github.com/Swaraj0160"
  }
};

export function getWeddingConfig(variant: FamilyVariant = getFamilyVariant()): WeddingConfig {
  return variant === 'dalvi' ? dalviConfig : maneConfig;
}

export const weddingConfig: WeddingConfig = getWeddingConfig();
