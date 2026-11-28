export interface CalendarEventParams {
  title: string;
  description: string;
  location: string;
  startDate: string; // Format: "YYYYMMDDTHHmmss"
  endDate: string;   // Format: "YYYYMMDDTHHmmss"
}

export function generateGoogleCalendarUrl(event: CalendarEventParams): string {
  const baseUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE";
  const params = new URLSearchParams({
    text: event.title,
    dates: `${event.startDate}/${event.endDate}`,
    details: event.description,
    location: event.location,
    ctz: "Asia/Kolkata",
    sf: "true",
    output: "xml"
  });

  return `${baseUrl}&${params.toString()}`;
}
