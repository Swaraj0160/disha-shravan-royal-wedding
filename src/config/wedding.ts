import type { WeddingConfig } from '../types/wedding';

const weddingSiteUrl = "https://disha-shravan-royal-wedding.vercel.app";
const verifiedMapsDestination = "https://www.google.com/maps/dir/?api=1&destination=19.3122856,72.8978805";

const rawWhatsAppMessage = `🌸 ॥ श्री सिद्धनाथ प्रसन्न ॥ 🌸

💐 *सप्रेम विवाह निमंत्रण* 💐

With immense joy and love, we cordially invite you and your family to celebrate the auspicious wedding of

❤️ *Disha & Shravan* ❤️

📅 *Date:* Saturday, 19 December 2026

🕰️ *शुभमुहूर्त:* 12:40 PM IST

📍 *विवाहस्थळ:*
Lemon Tree Hotel, Fountain City Waterpark, NH-48, Vasai.

💌 *Open our special wedding invitation:*
${weddingSiteUrl}

🗺️ *Venue & Directions:*
${verifiedMapsDestination}

आपण सहकुटुंब उपस्थित राहून वधू-वरास शुभाशीर्वाद द्यावेत, ही मनापासून विनंती.

Your presence and blessings will make our celebration truly complete.

*आपले विनीत,*
*सौ. संगीता व श्री. दिलीप संपतराव माने*
*चि. चैतन्य, चि. सागर व समस्त माने परिवार* 🙏`;

export const weddingConfig: WeddingConfig = {
  meta: {
    title: "Disha & Shravan | सप्रेम विवाह निमंत्रण",
    description:
      "With love and blessings, we invite you to celebrate our beautiful new beginning. 19 December 2026 · 12:40 PM IST · Lemon Tree Hotel, Vasai.",
    siteUrl: weddingSiteUrl,
    ogImage: "/assets/images/og-image.jpg"
  },

  openingCover: {
    video: "/assets/video/envelope-open.mp4",
    poster: "/assets/images/envelope-poster.jpg",
    tapHint: "Open Invitation",
    monogram: "D&S",
    invitationHeading: "सप्रेम विवाह निमंत्रण"
  },

  audio: {
    src: "/assets/audio/mangalam-shlok.mp3",
    title: "Nadaswaram Mangalam",
    loop: true
  },

  couple: {
    title: "Disha & Shravan",
    subtitle: "Two hearts, two families, one beautiful beginning.",
    monogram: "D&S",
    traditionalTitle: "चि. सौ. कां. दिशा आणि चि. श्रवण",
    divineBlessing: "॥ श्री सिद्धनाथ प्रसन्न ॥",
    invitationHeading: "सप्रेम विवाह निमंत्रण",

    heroImage: "/assets/images/couple-portrait.webp",
    portraitImage: "/assets/images/couple-portrait.webp",

    bride: {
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
    },

    groom: {
      title: "चि.",
      name: "Shravan",
      marathiName: "श्रवण",
      fullName: "Shravan",
      traditionalName: "चि. श्रवण",
      role: "Groom",
      marathiRole: "वर",

      parents: {
        father: "श्री. सुबोध विष्णुपंत दळवी",
        mother: "सौ. श्वेता"
      },

      lineage: "सौ. श्वेता व श्री. सुबोध विष्णुपंत दळवी यांचे द्वितीय चिरंजीव",
      englishLineage: "Second son of Mrs. Shweta and Mr. Subodh Vishnupant Dalvi."
    }
  },

  dates: {
    wedding: "2026-12-19T12:40:00+05:30",
    timezone: "Asia/Kolkata",
    displayWeddingDate: "Saturday, 19 December 2026",
    displayShortDate: "19-12-2026",
    muhurat: "12:40 PM IST",
    marathiMuhurat: "दुपारी १२:४० वा.",
    traditionalDate: "मार्गशीर्ष शु. १०, शके १९४८"
  },

  invocation: {
    divineBlessing: "॥ श्री सिद्धनाथ प्रसन्न ॥",
    invitationHeading: "सप्रेम विवाह निमंत्रण",
    ganeshaMantra: {
      sanskrit: "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
      englishTransliteration: "Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||",
      meaning:
        "O Lord Ganesha of curved trunk and the brilliance of a million suns, please make all our auspicious endeavors free of obstacles, always."
    },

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
      date: "Saturday, 19 December 2026",
      time: "12:40 PM IST",
      secondaryTime: "दुपारी १२:४० वा. • मार्गशीर्ष शु. १०, शके १९४८",
      description:
        "With divine blessings and heartfelt joy, we warmly invite you to grace the sacred wedding ceremony of Disha and Shravan.",
      venueName: "Lemon Tree Hotel, Vasai",
      address:
        "Fountain City Waterpark, 92/B, NH-48, Sasunavghar, Taluka Vasai, District Palghar, Mumbai–Ahmedabad Highway, Maharashtra – 401208, India.",
      mapsUrl: verifiedMapsDestination,
      image: "/assets/images/event-wedding.jpg"
    }
  ],

  venues: [
    {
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
    }
  ],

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
    subtext2:
      "Your presence and blessings will make our celebration truly complete.",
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
    text: rawWhatsAppMessage,
    shareUrl: `https://wa.me/?text=${encodeURIComponent(rawWhatsAppMessage)}`
  },

  signature: {
    text: "Made with love by Swaraj ❤️",
    authorName: "Swaraj",
    authorUrl: "https://github.com/Swaraj0160"
  },

  footer: {
    title: "Disha & Shravan",
    date: "19 December 2026",
    creditText: "Made with love by",
    creditLink: "https://github.com/Swaraj0160"
  }
};
