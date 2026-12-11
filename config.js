/* =====================================================================
   IVORY HEART — WEDDING INVITATION SETTINGS
   ---------------------------------------------------------------------
   Edit ONLY this file to make the invitation yours.
   Keep the quotes "..." around text. Save, then refresh the page.

   Personal guest links:
     index.html?to=Mr%20%26%20Mrs%20Silva   ->  "Dear Mr & Mrs Silva"
   Use links.html to generate these links for your whole guest list.
   ===================================================================== */

window.INVITE = {
  /* ---------- The couple ---------- */
  bride: {
    name: "Lochanie",
    parentsLabel: "Daughter of",
    parents: "Mr. Sarath Siriwardhane\n& Mrs. Suneetha Lunuvila",   // \n = new line
    phone: "+94 76 879 0393",
  },
  groom: {
    name: "Kivisara",
    parentsLabel: "Son of",
    parents: "Mr. Leelarathne Kannangara\n& Mrs. Jayawathi Kannangara",
    phone: "+94 71 184 4846",
  },

  /* ---------- Wedding date & time (24h, local Sri Lanka time) ---------- */
  date: "2027-02-18",
  time: "08:30",
  endTime: "16:00",         // shown in the heart ("8:30 AM – 4:00 PM") and used for the calendar entry
  timezone: "+05:30",

  /* ---------- Opening screen & hero ---------- */
  defaultGuest: "",           // shown when the link has no ?to= name (e.g. "Dear Guest")
  openHint: "Tap the seal to open",
  heroTop: "Together with our families",
  heroBottom: "Joyfully invite you to our wedding",
  inviteLine: "You are warmly invited to celebrate with us",
  inviteLinePlural: "You both are warmly invited to celebrate with us", // used when the name has "&" or "and"
  scratchTitle: "Scratch here",
  scratchLine: "to find our wedding date",

  /* ---------- Our story (the book) ---------- */
  story: {
    eyebrow: "How It Began",
    subtitle: "A few of the moments that brought us here.",
    items: [
      { year: "2025", title: "First Met", text: "At the beautiful Galle Fort, two paths crossed, and a beautiful story began." },
      { year: "2026", title: "The Proposal", text: "Amid the misty hills of Nuwara Eliya, a question was asked, and a heartfelt yes made our forever possible." },
      { year: "2027", title: "Forever", text: "And now, surrounded by everyone we love, we begin our beautiful journey together, forever." },
    ],
  },

  /* ---------- Events (icon: "church" | "rings" | "dinner" | "poruwa" | "music" | "car" | "pen") ---------- */
  events: [
    { title: "Poruwa Ceremony", time: "9:30 AM", place: "", note: "The traditional Poruwa ceremony", icon: "poruwa" },
    { title: "Registration", time: "10:36 AM", place: "", note: "The signing of our marriage registration", icon: "pen" },
    { title: "Lunch", time: "12:30 PM", place: "", note: "Lunch and celebrations to follow", icon: "dinner" },
    { title: "Going Away", time: "3:45 PM", place: "", note: "Join us as we wave the couple off on their new journey", icon: "car" },
  ],

  /* ---------- Dress code (set value to "" to hide the section) ---------- */
  dresscode: {
    value: "",                // empty = Dress Code section hidden. Type e.g. "Formal attire" to show it again.
    note: "We would love to see you in ivory, taupe, soft gold or champagne.",
    colors: ["#5A4D41", "#A08F7D", "#F7F3EC", "#D6C196", "#A98A4A"],
  },

  /* ---------- Gallery (put photos in /assets and list them here; [] hides it) ---------- */
  gallery: [
    "assets/photos/photo-1.webp",
    "assets/photos/photo-8.webp",
    "assets/photos/photo-7.webp",
    "assets/photos/photo-4.webp",
    "assets/photos/photo-5.webp",
    "assets/photos/photo-2.webp",
    "assets/photos/photo-3.webp",
  ],

  /* ---------- Venue ---------- */
  venue: {
    name: "Dumindu Hotel & Banquet Hall",
    address: "Kekanadura, Matara, Sri Lanka",
    mapQuery: "5.9645906,80.6152591",   // exact pin (latitude,longitude) for the map on the page
    mapUrl: "https://maps.app.goo.gl/6ZF9YvfXa8deoiPj7",            // the "Get directions" button opens this
  },

  /* ---------- RSVP ----------
     email:    replies are emailed to this address (free, via formsubmit.co).
               The FIRST reply sends you an "Activate form" email — click it once,
               then every reply arrives in your inbox.
     whatsapp: optional. Only used if email is left empty
               (international format, digits only, e.g. "94771234567").       */
  rsvp: {
    show: false,              // false = RSVP section hidden. Set to true to show it again.
    email: "",                // <-- put your personal email here, e.g. "yourname@gmail.com"
    whatsapp: "",
    deadline: "Kindly reply by the 18th of January 2027",
    message: "It would mean so much to have you with us. Please let us know if you can join the celebration.",
    maxGuests: 6,
  },

  /* ---------- Footer ---------- */
  footerLine: "Sealed with love.",

  /* ---------- Background music (optional) ----------
     Put an mp3 in /assets, e.g. "assets/music.mp3". Leave "" for none. */
  music: "assets/music.mp3",
};
