import type { WeddingConfig } from '../types/wedding';

export const weddingConfig: WeddingConfig = {
  meta: {
    title: "Arjun Weds Meenakshi - Tamil Wedding Invitation",
    description:
      "With the blessings of our elders, we joyfully invite you to celebrate the wedding of Arjun & Meenakshi, a beautiful beginning filled with love, tradition, and togetherness.",
    siteUrl: "https://arjunwedsmeenakshi.com",
    ogImage: "/assets/images/couple-portrait.jpg"
  },

  openingCover: {
    video: "/assets/video/envelope-open.mp4",
    poster: "/assets/images/envelope-poster.jpg",
    tapHint: "Tap to Open"
  },

  audio: {
    src: "/assets/audio/mangalam-shlok.mp3",
    title: "Nadaswaram Mangalam",
    loop: true
  },

  couple: {
    title: "Arjun Weds Meenakshi",
    subtitle: "A Beautiful Beginning",

    heroImage: "/assets/images/hero-couple.jpg",
    portraitImage: "/assets/images/couple-portrait.jpg",

    groom: {
      title: "Er.",
      name: "Arjun",
      fullName: "Er. Arjun",
      role: "Groom",

      parents: {
        father: "Shri R. Srinivasan",
        mother: "Smt. Lakshmi Srinivasan"
      }
    },

    bride: {
      title: "Ms.",
      name: "Meenakshi",
      fullName: "Ms. Meenakshi",
      role: "Bride",

      parents: {
        father: "Shri S. Ramesh",
        mother: "Smt. Meena Ramesh"
      }
    }
  },

  dates: {
    wedding: "2026-11-29T09:00:00+05:30",
    engagement: "2026-11-27T18:00:00+05:30",

    timezone: "Asia/Kolkata",

    displayWeddingDate: "Nov 29, 2026",
    displayShortDate: "29-11-2026"
  },

  invocation: {
    ganeshaMantra: {
      sanskrit: "ஓம் கம் கணபதயே நமஹ",
      englishTransliteration: "Om Gam Ganapataye Namaha",
      meaning:
        "With the blessings of Lord Ganesha, we begin this beautiful journey of love, harmony and togetherness."
    },

    blessings: {
      intro: "With the divine blessings of",

      elders: [
        "Late Shri R. Subramanian & Late Smt. Saraswathi",
        "Late Shri S. Krishnan & Late Smt. Janaki"
      ],

      invitationNote:
        "we cordially invite you and your family to grace the wedding ceremony of"
    }
  },

  events: [
    {
      id: "nichayathartham",
      title: "Nichayathartham",
      subtitle: "The Engagement Ceremony",

      date: "Nov 27, 2026",
      time: "06:00 PM",

      description:
        "A traditional exchange of rings and blessings as the families come together to celebrate the union.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",

      image: "/assets/images/event-engagement.jpg"
    },

    {
      id: "vratham",
      title: "Vratham",
      subtitle: "Seeking Divine Blessings",

      date: "Nov 28, 2026",
      time: "08:00 AM",

      description:
        "A sacred ceremony performed by both families seeking the blessings of the ancestors and the divine before the wedding.",

      venueName: "At Our Residence",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Vratham.jpg"
    },

    {
      id: "janavasam",
      title: "Janavasam",
      subtitle: "The Groom's Procession",

      date: "Nov 28, 2026",
      time: "06:00 PM",

      description:
        "Join us for an evening of music, celebration and the traditional Janavasam procession welcoming the groom.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Janavasam.jpg"
    },

    {
      id: "kashi-yatra",
      title: "Kashi Yatra",
      subtitle: "A Playful Tradition",

      date: "Nov 29, 2026",
      time: "08:30 AM",

      description:
        "A cherished Tamil wedding tradition where the groom symbolically sets out on a spiritual journey before being lovingly persuaded to embrace married life.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/kashi-yatra.jpg"
    },

    {
      id: "oonjal",
      title: "Oonjal",
      subtitle: "Love, Laughter & Blessings",

      date: "Nov 29, 2026",
      time: "09:00 AM",

      description:
        "The bride and groom are seated together on the traditional swing as family and friends shower them with blessings.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Oonjal.jpg"
    },

    {
      id: "muhurtham",
      title: "Muhurtham",
      subtitle: "The Sacred Wedding",

      date: "Nov 29, 2026",
      time: "10:30 AM",

      description:
        "The auspicious wedding ceremony featuring the sacred Thaali Kettu, Sapthapathi and traditional Tamil wedding rituals.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",
      image: "/assets/images/Muhurtham.jpg"
    },

    {
      id: "reception",
      title: "Reception",
      subtitle: "An Evening of Celebration",

      date: "Nov 29, 2026",
      time: "06:30 PM",

      description:
        "An evening of joy, music, delicious food and cherished moments with our family and friends.",

      venueName: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",

      mapsUrl: "https://maps.google.com",

      image: "/assets/images/event-wedding.jpg"
    }
  ],

  venues: [
    {
      id: "venue-engagement",
      type: "Nichayathartham Venue",
      name: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",
      mapsUrl: "https://maps.google.com"
    },

    {
      id: "venue-wedding",
      type: "Wedding Venue",
      name: "Sri Lakshmi Mahal",
      address: "Coimbatore, Tamil Nadu",
      mapsUrl: "https://maps.google.com"
    }
  ],

  wishes: [
    {
      id: "w1",
      name: "Karthik",
      message:
        "Wishing the beautiful couple a lifetime filled with love, laughter and togetherness! 💛🌸"
    },

    {
      id: "w2",
      name: "Priya",
      message:
        "May your journey together be blessed with endless happiness, prosperity and beautiful memories. 💐❤️"
    },

    {
      id: "w3",
      name: "Rohan & Sneha",
      message:
        "Congratulations to you both! May your married life be filled with love, laughter and countless blessings. 💍✨"
    },

    {
      id: "w4",
      name: "Vignesh",
      message:
        "Wishing you both a wonderful beginning and a beautiful life together. வாழ்க வளமுடன்! ❤️"
    },

    {
      id: "w5",
      name: "Divya",
      message:
        "May Lord Ganesha bless your new journey with happiness, peace and prosperity. Congratulations! 🌸"
    },

    {
      id: "w6",
      name: "Suresh & Family",
      message:
        "Heartiest congratulations to the lovely couple. May your home always be filled with love and laughter. 🙏❤️"
    }
  ],

  family: {
    withRegards: [
      "R. Srinivasan - Lakshmi",
      "S. Ramesh - Meena",
      "K. Mahesh - Revathi",
      "V. Suresh - Kavitha"
    ],

    withBestCompliments: [
      "Karthik - Priya",
      "Vignesh - Divya",
      "Arun - Swetha",
      "Sathish - Nandhini",
      "Prakash - Anitha",
      "Ravi - Deepa",
      "Gokul - Harini",
      "Mohan - Shalini"
    ],

    littleFlowers: [
      "Aadhira",
      "Aarav",
      "Dhruv",
      "Nila",
      "Rithvik",
      "Ishaan",
      "Ananya",
      "Kavin",
      "Diya",
      "Yuvan",
      "Aadhav",
      "Varsha",
      "Sanjay",
      "Harini"
    ],

    ourConcerns: [
      "Sri Lakshmi Textiles, Coimbatore",
      "Srinivasa Traders, Coimbatore",
      "Ramesh & Sons, Tiruppur",
      "Meena Silks, Coimbatore"
    ]
  },

  rsvp: {
    enabled: false,

    coordinators: [
      {
        name: "Mr. R. Srinivasan",
        phone: "+919876543210",
        displayPhone: "+91 98765 43210",
        whatsappUrl: "https://wa.me/919876543210",
        callUrl: "tel:+919876543210"
      },

      {
        name: "Mr. Karthik",
        phone: "+919876543211",
        displayPhone: "+91 98765 43211",
        whatsappUrl: "https://wa.me/919876543211",
        callUrl: "tel:+919876543211"
      }
    ]
  },

  reminder: {
    title: "The Auspicious Day Awaits",
    subtitle:
      "Your presence and blessings will make our celebration truly special.",

    instruction:
      "Tap the button below and select \"Save\" to add the wedding to your calendar and receive a reminder before our special day.",

    calendarEvent: {
      title: "Wedding of Arjun & Meenakshi",

      description:
        "Join us in celebrating the wedding ceremony of Arjun & Meenakshi. The auspicious Muhurtham begins at 10:30 AM.",

      location:
        "Sri Lakshmi Mahal, Coimbatore, Tamil Nadu",

      startDate: "20261129T103000",
      endDate: "20261129T130000"
    }
  },

  footer: {
    title: "Arjun Weds Meenakshi",
    date: "29-11-2026",
    creditText: "Crafted with love",
    creditLink: "https://ateliertechnologysolutions.com/"
  }
};