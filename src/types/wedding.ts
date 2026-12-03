export interface CouplePerson {
  title?: string;
  name: string;
  marathiName?: string;
  fullName: string;
  traditionalName?: string;
  role: 'Groom' | 'Bride';
  marathiRole?: string;
  parents: {
    father: string;
    mother: string;
  };
  lineage?: string;
  grandlineage?: string;
  englishLineage?: string;
  englishGrandlineage?: string;
  photo?: string;
}

export interface WeddingDates {
  wedding: string; // ISO 8601 string: "2026-12-19T12:40:00+05:30"
  engagement?: string;
  timezone: string;
  displayWeddingDate: string; // "Saturday, 19 December 2026"
  displayShortDate: string; // "19-12-2026"
  muhurat: string; // "12:40 PM IST"
  marathiMuhurat: string; // "दुपारी १२:४० वा."
  traditionalDate: string; // "मार्गशीर्ष शु. १०, शके १९४८"
}

export interface InvocationConfig {
  divineBlessing: string; // "॥ श्री सिद्धनाथ प्रसन्न ॥"
  invitationHeading: string; // "सप्रेम विवाह निमंत्रण"
  ganeshaMantra: {
    sanskrit: string;
    englishTransliteration?: string;
    meaning?: string;
  };
  blessings: {
    intro: string;
    elders?: string[];
    invitationNote: string;
  };
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  secondaryTime?: string;
  description?: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  image: string;
  icon?: string;
}

export interface VenueDetail {
  id: string;
  type: string;
  name: string;
  address: string;
  mapsUrl: string;
  viewMapUrl?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface GuestWish {
  id: string;
  name: string;
  message: string;
  date?: string;
}

export interface FamilyInvitationConfig {
  headline: string;
  subtext: string;
  subtext2: string;
  marathiNote: string;
  closingHeading: string;
  inviters: string[];
  englishInviters?: string[];
  traditionalClosing: string;
}

export interface WeddingConfig {
  meta: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
  };
  openingCover: {
    video: string;
    poster: string;
    tapHint: string;
    monogram?: string;
    invitationHeading?: string;
  };
  audio: {
    src: string;
    title: string;
    loop: boolean;
  };
  couple: {
    order?: 'bride-first' | 'groom-first';
    title: string;
    subtitle: string;
    monogram: string;
    traditionalTitle: string;
    divineBlessing: string;
    invitationHeading: string;
    heroImage: string;
    portraitImage: string;
    bride: CouplePerson;
    groom: CouplePerson;
  };
  dates: WeddingDates;
  invocation: InvocationConfig;
  events: WeddingEvent[];
  venues: VenueDetail[];
  wishes: GuestWish[];
  reminder: {
    title: string;
    subtitle: string;
    instruction: string;
    calendarEvent: {
      title: string;
      description: string;
      location: string;
      startDate: string;
      endDate: string;
    };
  };
  familyInvitation: FamilyInvitationConfig;
  whatsappShare: {
    text: string;
    shareUrl: string;
  };
  signature: {
    text: string;
    authorName: string;
    authorUrl: string;
  };
  footer: {
    title: string;
    date: string;
    creditText: string;
    creditLink: string;
  };
}
