/* =====================================================================
   ALLAWAH WEBSITE — ANNOUNCEMENT BANNER
   Edit this file to change the banner on the homepage and events page.
   Only change the text between the quote marks "like this".
   ===================================================================== */

window.ALLAWAH_BANNER = {

  // Turn the banner on (true) or off (false)
  show: true,

  // Style: "christmas" (cream with red & green airmail border), "dark" or "light"
  theme: "christmas",

  // Twinkling stars across the banner (true or false)
  stars: true,

  // The banner appears from this date and disappears after this date (YYYY-MM-DD)
  showFrom: "2026-11-30",
  hideAfter: "2026-12-20",

  // The event date — used for the "X days to go" countdown. Leave "" for no countdown.
  date: "2026-12-20",

  // Event logo/graphic (leave "" to show the title as text instead)
  logo:  "images/christmas-logo.jpg",
  title: "An Allawah Church Christmas",

  // The words on the banner
  label: "You're invited",
  when:  "Sunday 20 Dec · 5pm",
  where: "St George Christian School, 67 Woids Avenue, Allawah",
  text:  "",

  // What's on — each line has an icon and a few words.
  // Icons you can use: "music", "book", "kids", "grill", "star", "gift", "heart", "coffee"
  highlights: [
    { icon: "music", text: "Christmas carols" },
    { icon: "book",  text: "Bible talk" },
    { icon: "kids",  text: "Kids activities" },
    { icon: "grill", text: "Sausage sizzle" }
  ],

  // Share button: shares a link to the site, or this picture of the event
  share: true,
  shareImage: "images/christmas-share.jpg",

  // Buttons (leave the text "" to hide a button)
  button:  "Get directions",
  link:    "https://www.google.com/maps/dir/?api=1&destination=Allawah+Community+Church%2C+67+Woids+Ave%2C+Allawah+NSW+2218&travelmode=driving",
  button2: "Plan your visit",
  link2:   "index.html#new"
};
