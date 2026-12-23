// Dates and addresses come from the Wisconsin LGBTQ History Project
// (wislgbthistory.com, CC BY-NC-SA 4.0). Descriptions are our own words.
// spans: years open, as [first, last]. null means still open.
// about: true when the source marks a year as approximate.

export type Spot = {
  name: string;
  address: string;
  lat: number;
  lng: number;
  spans: [number, number | null][];
  note: string;
  about?: boolean;
};

export const FIRST = 1946;
export const LAST = 2026;

export const SPOTS: Spot[] = [
  { name: "Three Bells", address: "763 University Ave", lat: 43.07318, lng: -89.39877, spans: [[1946, 1970]], note: "The earliest Madison bar in the archive." },
  { name: "602 Club", address: "602 University Ave", lat: 43.07325, lng: -89.39595, spans: [[1951, 1994]], note: "Gay men drank here for decades before Stonewall. The front bar was understood to be theirs." },
  { name: "Kollege Klub", address: "714 State St", lat: 43.07498, lng: -89.39768, spans: [[1953, 1972]], note: "Listed in the archive during these years." },
  { name: "Belmont Hotel Bar", address: "39 N Pinckney St", lat: 43.07578, lng: -89.38341, spans: [[1962, 1967]], note: "Hotel bar on the Capitol Square." },
  { name: "Fireside Lounge", address: "1229 Regent St", lat: 43.06767, lng: -89.40667, spans: [[1962, 1967]], note: "Listed in the archive during these years." },
  { name: "Lombardo's Piano Lounge", address: "119 E Main St", lat: 43.07482, lng: -89.38154, spans: [[1963, 1969]], note: "Piano bar at the address where The Rigby is today." },
  { name: "Dangle Lounge", address: "119 E Main St", lat: 43.07482, lng: -89.38154, spans: [[1966, 1982]], note: "At the address where The Rigby is today." },
  { name: "Clinique", address: "110 N Hamilton St", lat: 43.07756, lng: -89.38416, spans: [[1968, 1971]], note: "Listed in the archive during these years." },
  { name: "Velvet Swing", address: "317 W Gorham St", lat: 43.0747, lng: -89.3917, spans: [[1968, 1971]], note: "Listed in the archive during these years.", about: true },
  { name: "Stop Lite", address: "302 E Wilson St", lat: 43.0747, lng: -89.37841, spans: [[1969, 1975]], note: "Listed in the archive during these years." },
  { name: "Pirate Ship", address: "116 N Fairchild St", lat: 43.07417, lng: -89.38755, spans: [[1970, 1983]], note: "Listed in the archive during these years.", about: true },
  { name: "The Back Door", address: "46 N Park St", lat: 43.06888, lng: -89.40102, spans: [[1972, 1977]], note: "Rodney Scheel's first bar, and Madison's first gay-owned gay bar. Its yearly party grew into the MAGIC Picnic." },
  { name: "The Cardinal Bar", address: "418 E Wilson St", lat: 43.07536, lng: -89.3774, spans: [[1974, 2017], [2023, null]], note: "Ricardo Gonzalez opened it as a gay Latin club. It closed in 2017 and came back in 2023." },
  { name: "Going My Way", address: "111 W Main St", lat: 43.0729, lng: -89.3843, spans: [[1977, 1983]], note: "Promoted as Madison's newest and biggest gay bar. Later called One Eleven West." },
  { name: "Rod's", address: "636 W Washington Ave", lat: 43.06808, lng: -89.39364, spans: [[1979, 1996]], note: "Leather and Levi's bar in the Hotel Washington basement, known around the region. Lost in the 1996 fire." },
  { name: "Lysistrata", address: "325 W Gorham St", lat: 43.07458, lng: -89.39188, spans: [[1979, 1985]], note: "Lesbian bar and restaurant." },
  { name: "Sam's", address: "1206 Regent St", lat: 43.0677, lng: -89.4063, spans: [[1979, 1984]], note: "Listed in the archive during these years." },
  { name: "The New Bar", address: "636 W Washington Ave", lat: 43.06808, lng: -89.39364, spans: [[1984, 1996]], note: "Dance club upstairs in the Hotel Washington. Lost in the 1996 fire.", about: true },
  { name: "Back East", address: "508 E Wilson St", lat: 43.07584, lng: -89.3767, spans: [[1984, 1989]], note: "Moved to East Washington in 1989." },
  { name: "Shamrock Bar & Grille", address: "117 W Main St", lat: 43.07282, lng: -89.3844, spans: [[1985, null]], note: "Still open, and one of Madison's longest-running gay bars." },
  { name: "Back East II, then Club 3054", address: "3054 E Washington Ave", lat: 43.10521, lng: -89.34115, spans: [[1989, 1993]], note: "Big east side space with a mixed crowd of women and men." },
  { name: "Ray's Bar & Grill", address: "2415 Winnebago St", lat: 43.09776, lng: -89.34939, spans: [[1992, 1995]], note: "The first of three homes for Ray's." },
  { name: "Fyfe's Corner Bistro", address: "1344 E Washington Ave", lat: 43.0868, lng: -89.3667, spans: [[1994, 1999]], note: "Listed in the archive during these years." },
  { name: "Geraldine's and Ray's", address: "3052 E Washington Ave", lat: 43.10515, lng: -89.34125, spans: [[1994, 2003]], note: "Opened as Reflections, then ran under several names." },
  { name: "Manoeuvres", address: "150 S Blair St", lat: 43.07695, lng: -89.37676, spans: [[1995, 1998]], note: "Outgrew this space, so its owner opened Club 5." },
  { name: "R Place, then Scandals", address: "121 W Main St", lat: 43.07275, lng: -89.3845, spans: [[1996, 1997]], note: "Opened three months after the Hotel Washington fire, two doors from the Shamrock." },
  { name: "Kirby's Klub", address: "121 W Main St", lat: 43.07275, lng: -89.3845, spans: [[1997, 1999]], note: "Took over from Scandals." },
  { name: "Club 5, now FIVE", address: "5 Applegate Ct", lat: 43.0329, lng: -89.40606, spans: [[1998, null]], note: "Several bars under one roof, including a women's bar, the Foxhole. Now FIVE Nightclub." },
  { name: "Greenbush", address: "914 Regent St", lat: 43.06771, lng: -89.40121, spans: [[1998, 2000]], note: "Listed in the archive during these years." },
  { name: "Rainbow Room", address: "121 W Main St", lat: 43.07275, lng: -89.3845, spans: [[1999, 2004]], note: "The fifth LGBTQ+ bar at this address in about three years." },
  { name: "CE's", address: "2415 Winnebago St", lat: 43.09776, lng: -89.34939, spans: [[2000, 2003]], note: "In the first Ray's building." },
  { name: "Club Majestic", address: "115 King St", lat: 43.0746, lng: -89.3808, spans: [[2003, 2005]], note: "In the building that is now the Majestic Theatre." },
  { name: "Ray's, third home", address: "2526 E Washington Ave", lat: 43.09984, lng: -89.34944, spans: [[2004, 2007]], note: "The last home for Ray's." },
  { name: "The Portal", address: "310 S Brearly St", lat: 43.08122, lng: -89.36862, spans: [[2005, 2006]], note: "Listed in the archive during these years.", about: true },
  { name: "Woof's", address: "114 King St", lat: 43.0747, lng: -89.38092, spans: [[2008, null]], note: "Still open." },
  { name: "Plan B, then Prism", address: "924 Williamson St", lat: 43.07986, lng: -89.36926, spans: [[2009, 2019]], note: "Willy Street dance club. It became Prism in 2019 and closed that year." },
  { name: "Bernell's", address: "2513 Seiferth Rd", lat: 43.06206, lng: -89.30745, spans: [[2025, 2026]], note: "Madison's first women-centered sports bar, opened by Rita Adair in honor of her late wife." },
];

export const EVENTS: { year: number; text: string; url: string }[] = [
  { year: 1969, text: "Months after Stonewall, the Madison Alliance for Homosexual Equality forms. It's Wisconsin's first gay rights group.", url: "https://www.wislgbthistory.com/organizations/organization-directory/madison-alliance-for-homosexual-equality" },
  { year: 1970, text: "The group holds a day-long teach-in and a dance at Memorial Union.", url: "https://www.wortfm.org/madison-in-the-seventies-gay-rights/" },
  { year: 1973, text: "Judy Greenspan runs for the Madison School Board as an out lesbian.", url: "https://www.cityofmadison.com/mayor/blog/2023-06-22/june-is-pride-month-in-madison" },
  { year: 1975, text: "Madison bans discrimination based on sexual orientation, the first city in Wisconsin to do it.", url: "https://ourliveswisconsin.com/article/a-truly-civil-servant/" },
  { year: 1982, text: "Wisconsin becomes the first state to pass a gay rights law.", url: "https://ourliveswisconsin.com/article/the-pink-plaque-tour/" },
  { year: 1989, text: "GALVAnize leads a major march for gay and lesbian rights in Madison on May 6.", url: "https://en.wikipedia.org/wiki/Madison_Pride_and_MAGIC_Picnic" },
  { year: 1992, text: "UW–Madison's LGBTQ+ campus center opens.", url: "https://www.uwalumni.com/news/watw-finding-ones-center/" },
  { year: 1996, text: "Fire destroys the Hotel Washington on February 18, taking Rod's, the New Bar and Café Palms with it.", url: "https://www.wislgbthistory.com/places/places-directory/rods" },
  { year: 2019, text: "Plan B becomes Prism, which closes the same year.", url: "https://archive.wislgbthistory.com/business/bars-wis.htm" },
  { year: 2023, text: "The Cardinal Bar comes back, six years after it closed.", url: "https://madison.com/news/local/the-cardinal-bar-reopens/article_1c41bd3a-1780-11ee-a2ea-8bbfc295d836.html" },
  { year: 2026, text: "Delta Beer Lab closes in October, and Bernell's says it will close in December. OutReach gets ready to move to Dewey Court.", url: "https://ourliveswisconsin.com/article/outreach-lgbtq-community-center-announces-move-to-williamson-marquette-neighborhood/" },
];

export const openIn = (s: Spot, y: number) => s.spans.some(([a, b]) => y >= a && y <= (b ?? LAST));
