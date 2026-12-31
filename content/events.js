// Events. Add one block per event. Upcoming events appear under "Upcoming events",
// sorted by date. The day after an event, it moves to "Past events" on its own,
// newest first, so there's no need to delete anything.
//
//   title       Name of the event
//   date        "YYYY-MM-DD" (for a series, its first date)
//   until       Optional "YYYY-MM-DD" last date, for a series such as a summer season.
//               A series shows its months ("Jun–Sep") instead of a single day.
//   start/end   Times like "7:00pm" or "19:00" (leave "" to show "Time to be announced")
//   when        Optional text shown in place of the times, e.g. "Fridays, all summer"
//   venue       Venue name
//   area        Neighborhood and city
//   note        Optional one-line description
//   link        Optional ticket or RSVP address (shown while the event is upcoming)
//   linkLabel   Optional text for that link (defaults to "Tickets and details")
//   recapLink   Optional photos or recap address (shown once the event is past)
//   recapLabel  Optional text for that link (defaults to "Photos and recap")

window.COMMON_STEPS_EVENTS = [
  {
    title: "The Tango Experience: Beginner Series [SOLD OUT]",
    date: "2027-01-07",
    until: "2027-01-28",
    when: "Four Thursdays: Jan 7, 21 and 28, 7:00 to 8:30 pm at Mango Studio; Jan 14, 6:30 to 8:00 pm at Upstairs at Bow",
    venue: "Mango Studio, 112 Bishop Allen Dr, Central Square, Cambridge, and Upstairs at Bow, 1 Bow Market Way, Union Square, Somerville",
    area: "Central Square, Cambridge and Union Square, Somerville",
    note: "A four-week series for people new to tango who want to improve fast. No dance experience needed. Each 90-minute class is followed by 30 minutes for questions, practice, and socializing. Capped at 10 couples. Taught by Paloma Rodríguez and Roger Wood, with Sam Galler and guest instructors. $120 for an individual, $220 for a couple.",
    link: "https://forms.gle/NB1NnyXvQUhLTi2V9",
    linkLabel: "Register",
    recapLink: "",
    recapLabel: ""
  },
  {
    title: "Tango Night at Lou's",
    date: "2027-01-20",
    start: "6:00pm",
    end: "11:00pm",
    venue: "Lou's, 13 Brattle St",
    area: "Harvard Square, Cambridge",
    note: "Two beginner tango lessons, at 6 and 7 pm (the 7 pm lesson is sold out), then social dancing from 8 pm to music from DJ Facha. No partner or experience needed. $20 with a lesson, $15 for social dancing only.",
    link: "https://www.eventbrite.com/e/january-tango-night-lous-in-harvard-square-tickets-2007023596605",
    linkLabel: "Tickets on Eventbrite",
    recapLink: "https://www.eventbrite.com/e/january-tango-night-lous-in-harvard-square-tickets-2007023596605",
    recapLabel: "Event page on Eventbrite"
  },
    {
    title: "Free Argentine Tango Class @ Harvard KiOSK",
    date: "2026-12-19",
    start: "1:00pm",
    end: "3:00pm",
    venue: "Cambridge KiOSK, 0 Harvard Square",
    area: "Harvard Square, Cambridge",
    note: "Free beginner tango lesson open to all as part of the Cambridge KiOSK Winter Residency.",
    link: "https://cambridgekiosk.org/happenings/",
    linkLabel: "Cambridge KiOSK events page",
    recapLink: "https://cambridgekiosk.org/happenings/",
    recapLabel: "Cambridge KiOSK events page"
  },
  {
    title: "Tango Night at Lou's",
    date: "2026-12-16",
    start: "7:00pm",
    end: "11:00pm",
    venue: "Lou's, 13 Brattle St",
    area: "Harvard Square, Cambridge",
    note: "A beginner tango lesson, then social dancing. No partner needed.",
    link: "https://www.wearelous.com/lous-live/tango-night-dec",
    linkLabel: "Event page at Lou's",
    recapLink: "https://www.wearelous.com/lous-live/tango-night-dec",
    recapLabel: "Event page at Lou's"
  },
  {
    title: "Tango Night at Lou's [SOLD OUT]",
    date: "2026-11-18",
    start: "7:00pm",
    end: "11:00pm",
    venue: "Lou's, 13 Brattle St",
    area: "Harvard Square, Cambridge",
    note: "A beginner tango lesson, then social dancing to music from DJ Facha. No partner needed.",
    link: "",
    linkLabel: "",
    recapLink: "https://www.wearelous.com/lous-live/tango-night",
    recapLabel: "Event page at Lou's"
  },
  {
    title: "Milonga Clandestina [SOLD OUT]",
    date: "2026-11-12",
    start: "7:00pm",
    end: "11:00pm",
    venue: "Nook and Upstairs at Bow, 1 Bow Market Way",
    area: "Bow Market, Somerville",
    note: "An evening of tango: classic tango music in the Nook and Upstairs, dancing upstairs, and tango-themed drinks. 21+.",
    recapLink: "https://www.upstairsatbow.com/public-events/milonga-clandestina-an-evening-of-tango",
    recapLabel: "Event page at Upstairs at Bow"
  },
  {
    title: "Tango at the Dorchester Food Co-op's 3rd Birthday",
    date: "2026-10-23",
    start: "6:00pm",
    end: "7:30pm",
    venue: "Dorchester Food Co-op, 191 Bowdoin St",
    area: "Dorchester, Boston",
    note: "A free tango class with the Dorchester Food Co-op, held outside on the right side of the co-op.",
    recapLink: "https://luma.com/diqla48j",
    recapLabel: "Event page on Luma"
  },
  {
    title: "Halloween Pulso Milonga",
    date: "2026-10-31",
    start: "6:00pm",
    end: "10:00pm",
    venue: "Margaret Jewett Hall, First Church in Cambridge",
    area: "Harvard Square, Cambridge",
    note: "A Halloween milonga mixing classic and alternative tango, with dinner provided.",
    recapLink: "https://www.thebostoncalendar.com/events/halloween-tango-night",
    recapLabel: "Listing on The Boston Calendar"
  },
  {
    title: "Tango al Fresco",
    date: "2027-05-07",
    until: "2027-09-24",
    start: "5:30pm",
    end: "8:30pm",
    when: "Every Friday, 5:30 to 8:30 pm, May to September",
    venue: "Kendall Urban Park Roof Garden, 325 Main St",
    area: "Kendall Square, Cambridge",
    note: "Free outdoor tango with a free beginner lesson at 6:30. Rain or shine: if it rains, we move next door to the lobby at 355 Main St.",
    link: "https://maps.app.goo.gl/fqdfEa4eacBpEY6u9",
    linkLabel: "Map and directions"
  },
  {
    title: "Pulso: Live!",
    date: "2026-01-28",
    start: "7:00pm",
    end: "11:00pm",
    venue: "Sala de Puerto Rico, MIT Stratton Student Center",
    area: "Cambridge",
    note: "An alternative tango milonga with live music from Colombian artist Manuela Sánchez Goubert, DJ Fidan spinning traditional, modern, and alternative tango, and Venezuelan empanadas.",
    recapLink: "https://calendar.mit.edu/event/pulso-an-alternative-tango-event-mit-jan2026",
    recapLabel: "Event page on the MIT calendar"
  },
  {
    title: "Pulso: Holiday Edition [SOLD OUT]",
    date: "2025-12-18",
    start: "7:00pm",
    end: "11:00pm",
    venue: "Room 401, MIT Stratton Student Center",
    area: "Cambridge",
    note: "A holiday milonga with DJ Fidan playing mostly alternative tandas, plus latkes, babka, rugelach, and cider.",
    recapLink: "https://calendar.mit.edu/event/pulso-an-alternative-tango-event-holiday-edition-2025",
    recapLabel: "Event page on the MIT calendar"
  },
  {
    title: "Tango al Fresco",
    date: "2026-06-01",
    until: "2026-09-30",
    start: "5:30pm",
    end: "8:30pm",
    when: "Every Friday evening, all summer",
    venue: "Kendall Urban Park Roof Garden",
    area: "Kendall Square, Cambridge",
    note: "Free outdoor tango with a free beginner lesson. Our second summer season.",
    recapLink: "https://calendar.mit.edu/event/free-outdoor-tango-kendall-urban-park-roof-garden",
    recapLabel: "Event page on the MIT calendar"
  },
  {
    title: "Desde El Amor, Tango [SOLD OUT]",
    date: "2025-11-12",
    start: "7:00pm",
    end: "9:00pm",
    venue: "Kresge Little Theater, MIT",
    area: "Cambridge",
    note: "A sold-out concert by Daniel Binelli (bandoneon) and Polly Ferman (piano), with dancers Hernán Brizuela and Anita Flejter, presented by the MIT Tango Club and followed by a tango social.",
    recapLink: "https://calendar.mit.edu/event/daniel-binelli-and-polly-ferman-desde-el-amor-tango-2025",
    recapLabel: "Event page on the MIT calendar"
  },
  {
    title: "Tango al Fresco",
    date: "2025-06-01",
    until: "2025-09-30",
    start: "5:00pm",
    end: "7:30pm",
    when: "Every Friday evening, all summer",
    venue: "Kendall Urban Park Roof Garden",
    area: "Kendall Square, Cambridge",
    note: "Free outdoor tango with a free beginner lesson. Our second summer season.",
    recapLink: "",
    recapLabel: ""
  },  
];
