// Every listing on the site lives here. To add a place, copy an entry and edit it.
//
// need:     which stripe of the flag it belongs to
// tie:      "space"     made by and for LGBTQ+ people
//           "owned"     LGBTQ+ owned, according to the source
//           "welcoming" queer friendly, but not a specifically LGBTQ+ place
// proof:    "confirmed" we found recent evidence that it is open or active
//           "listed"    a trusted guide lists it, but we have not confirmed it ourselves
//           "pick"      queer friendly, vouched for by Bennett
// checked:  the day someone last looked at the listing
//
// Leave out address, lat and lng if you are not sure of them. The place still
// shows in the list, just not on the map.

export type Need = "night" | "food" | "shop" | "people" | "health" | "faith";
export type Tie = "space" | "owned" | "welcoming";
export type Proof = "confirmed" | "listed" | "pick";

export type Place = {
  id: string;
  name: string;
  need: Need;
  kind: string;
  tie: Tie;
  proof: Proof;
  about: string;
  why: string;
  notice?: string;
  address?: string;
  lat?: number;
  lng?: number;
  phone?: string;
  url?: string;
  source?: { label: string; url: string };
  checked: string;
};

export const NEEDS: { id: Need; label: string; short: string }[] = [
  { id: "night", label: "Go out tonight", short: "Nightlife" },
  { id: "food", label: "Get coffee or a meal", short: "Food and coffee" },
  { id: "shop", label: "Shop and see art", short: "Shops and art" },
  { id: "people", label: "Find my people", short: "Groups" },
  { id: "health", label: "Get health care", short: "Health" },
  { id: "faith", label: "Worship and belong", short: "Faith" },
];

export const TIES: Record<Tie, string> = {
  space: "By and for LGBTQ+ people",
  owned: "LGBTQ+ owned",
  welcoming: "Queer friendly",
};

const D = "2026-12-22";

const DM = {
  label: "Destination Madison",
  url: "https://www.visitmadison.com/blog/stories/post/lgbtq-owned-businesses-in-madison/",
};
const OL = {
  label: "Our Lives magazine",
  url: "https://ourliveswisconsin.com/article/queer-owned-wisconsin-venues-directory/",
};
const OLF = {
  label: "Our Lives faith directory",
  url: "https://ourliveswisconsin.com/article/madison-area-faith-directory-2/",
};
const DC = {
  label: "The Daily Cardinal",
  url: "https://www.dailycardinal.com/article/2024/06/an-lgbtq-students-guide-to-madison",
};
const EC = {
  label: "Explore With Chase",
  url: "https://explorewithchase.com/trans-travel-guide-madison-wisconsin/",
};
const IG = {
  label: "IGLTA",
  url: "https://www.iglta.org/blog/post/build-your-madison-wi-itinerary-with-advice-from-queer-locals/",
};
const OR = {
  label: "OutReach",
  url: "https://www.outreachmadisonlgbt.org/social-support-groups",
};

const DM_WHY = "On the city tourism office's list of LGBTQ+ owned and friendly businesses.";
const PICK_WHY = "My pick. It isn't an LGBTQ+ place, but it's queer friendly.";

const faith = (
  id: string,
  name: string,
  kind: string,
  address: string,
  lat: number,
  lng: number,
  site: string | undefined,
  about: string
): Place => ({
  id,
  name,
  need: "faith",
  kind,
  tie: "welcoming",
  proof: "listed",
  about,
  why: "Listed as openly affirming of LGBTQ+ people.",
  address,
  lat,
  lng,
  ...(site ? { url: `https://${site}` } : {}),
  source: OLF,
  checked: D,
});

export const PLACES: Place[] = [
  // Go out tonight
  {
    id: "woofs", name: "Woof's", need: "night", kind: "Bar", tie: "owned", proof: "confirmed",
    about: "Gay sports bar near the Capitol, and where the bear and leather crowd goes. There's a patio in summer.",
    why: "LGBTQ+ owned gay bar.",
    address: "114 King St", lat: 43.0747, lng: -89.38092, url: "https://madwoofs.com/", source: OL, checked: D,
  },
  {
    id: "five-nightclub", name: "FIVE Nightclub", need: "night", kind: "Dance club", tie: "space", proof: "confirmed",
    about: "The big gay dance club, off the Beltline. They also do drag and bingo.",
    why: "Madison's queer nightclub.",
    address: "5 Applegate Ct", lat: 43.0329, lng: -89.40606, url: "https://fivenightclubmadison.com/", source: OL, checked: D,
  },
  {
    id: "shamrock", name: "Shamrock Bar & Grille", need: "night", kind: "Bar", tie: "space", proof: "confirmed",
    about: "Dive bar with food, a block off the Capitol Square.",
    why: "A gay bar since 1985.",
    address: "117 W Main St", lat: 43.07282, lng: -89.3844, url: "https://www.instagram.com/shamrockbarandgrille", source: DC, checked: D,
  },
  {
    id: "cardinal-bar", name: "The Cardinal Bar", need: "night", kind: "Bar and dance hall", tie: "owned", proof: "confirmed",
    about: "I love dancing the night away at Cardinal Bar and Salsa Thursdays to feel like I'm back in Santiago. The salsa lesson starts at 8:30 pm on Thursdays, and it's $10. The bar opened in 1974, closed in 2017 and reopened in 2023. Live music, tile dance floor.",
    why: "LGBTQ+ bar with roots in Madison's gay and Latino communities.",
    address: "418 E Wilson St", lat: 43.07536, lng: -89.3774, phone: "608-298-7306", url: "https://thecardinalbarmadison.com/", source: OL, checked: "2026-12-30",
  },
  {
    id: "giant-jones", name: "Giant Jones Brewing", need: "night", kind: "Brewery", tie: "owned", proof: "listed",
    about: "Organic brewery with a taproom. They host a lot of queer events.",
    why: "Queer and trans owned, by wives Erika and Jessica.",
    address: "931 E Main St", lat: 43.0818, lng: -89.37164, url: "https://giantjones.com/", source: EC, checked: D,
  },
  {
    id: "herbiery", name: "The Herbiery", need: "night", kind: "Brewery", tie: "owned", proof: "listed",
    about: "They brew beer with herbs and spices, no hops. The taproom closed in early 2025 and reopened that August.",
    why: "Trans owned, and calls itself a queer-forward space.",
    address: "2015 Winnebago St, Suite 101", lat: 43.09265, lng: -89.35461, url: "https://isthmus.com/food-drink/beer/herbiery-taproom-news-madison-atwood/", source: OL, checked: D,
  },
  {
    id: "dyke-dive", name: "Dyke Dive", need: "night", kind: "Pop-up party", tie: "space", proof: "listed",
    about: "A party for queer women and their friends. It moves from bar to bar, so look up the next one first.",
    why: "Madison doesn't have a lesbian bar, so this moves around.",
    source: { label: "City Cast Madison", url: "https://madison.citycast.fm/podcasts/dyke-dive-madisons-coolest-lesbian-pop-up" }, checked: D,
  },
  {
    id: "lesbian-pop-up-bar", name: "Lesbian Pop Up Bar", need: "night", kind: "Pop-up bar", tie: "space", proof: "confirmed",
    about: "Once a month, in a different place each time. People also call it LPub.",
    why: "Run by and for lesbians, with other queer people and allies welcome.",
    source: { label: "Our Lives events", url: "https://ourliveswisconsin.com/events/category/madison-south-central/month/" }, checked: D,
  },
  {
    id: "bianca-lynn-breeze", name: "Bianca Lynn Breeze Productions", need: "night", kind: "Drag shows", tie: "space", proof: "confirmed",
    about: "Puts on drag shows and drag bingo around the city.",
    why: "Drag shows produced by local performer Bianca Lynn Breeze.",
    url: "https://www.visitmadison.com/listings/bianca-lynn-breeze-(blb)-productions/185943/", source: DM, checked: D,
  },
  {
    id: "sotto", name: "Sotto", need: "night", kind: "Dance club", tie: "welcoming", proof: "confirmed",
    about: "Basement club near State Street with DJs on weekends.",
    why: "Described as LGBTQ+ friendly, though it isn't a gay club.",
    address: "303 N Henry St", lat: 43.07485, lng: -89.38993, source: DC, checked: D,
  },
  {
    id: "high-noon-saloon", name: "High Noon Saloon", need: "night", kind: "Music venue", tie: "welcoming", proof: "confirmed",
    about: "Live music and dance nights on East Washington.", why: "It isn't an LGBTQ+ venue, but it hosted the queer dance party Hot Summer Gays in 2025.",
    address: "701 E Washington Ave", lat: 43.07974, lng: -89.37676, source: { label: "Our Lives magazine", url: "https://ourliveswisconsin.com/venue/high-noon-saloon/" }, checked: "2026-12-30",
  },
  {
    id: "majestic", name: "Majestic Theatre", need: "night", kind: "Music venue", tie: "welcoming", proof: "confirmed",
    about: "Downtown concert hall on King Street.", why: "It isn't an LGBTQ+ venue, but it has drag shows sometimes, like Grateful Drag in September 2026.", source: { label: "Majestic Theatre", url: "https://majesticmadison.com/event/bertha-grateful-drag/" }, checked: "2026-12-30",
  },
  {
    id: "moms-bar", name: "Mom's Bar", need: "night", kind: "Bar", tie: "welcoming", proof: "pick",
    about: "I love ending my night at Mom's for show tunes after a night out.", why: PICK_WHY, checked: D,
  },
  {
    id: "roxxy", name: "Roxxy", need: "night", kind: "Party bar", tie: "welcoming", proof: "pick",
    about: "Roxxy is great to take a friend who's ready to hit the dance floor. They play 2000s and 2010s music and do theme nights.",
    why: PICK_WHY,
    address: "327 W Gorham St", lat: 43.07456, lng: -89.39193, phone: "608-283-1046", url: "https://www.roxxybar.com/madison-events/", checked: D,
  },

  // Coffee or a meal
  {
    id: "forward-craft", name: "Forward Craft & Coffee", need: "food", kind: "Coffee and beer", tie: "owned", proof: "listed",
    about: "Coffee shop that turns into a beer bar at night. They run trivia and a cribbage league.",
    why: "LGBTQ+ and Asian American owned.",
    address: "2166 Atwood Ave", lat: 43.09313, lng: -89.35018, url: "https://forwardcraft.com/", source: OL, checked: D,
  },
  {
    id: "cargo-coffee", name: "Cargo Coffee", need: "food", kind: "Cafe", tie: "owned", proof: "listed",
    about: "They roast their own coffee. You can also get food, beer or wine.",
    why: "Queer and family owned.",
    address: "750 E Washington Ave", lat: 43.0803, lng: -89.3764, phone: "608-709-1309", url: "https://www.visitmadison.com/listings/cargo-coffee/184737/", source: EC, checked: D,
  },
  {
    id: "fair-trade-coffee", name: "Fair Trade Coffee House", need: "food", kind: "Cafe", tie: "owned", proof: "listed",
    about: "Coffee shop on State Street, close to campus. They bake in house and serve breakfast and lunch.",
    why: "LGBTQ+ owned.",
    address: "418 State St", lat: 43.07485, lng: -89.39208, phone: "608-268-0477", url: "https://www.visitmadison.com/listings/fair-trade-coffee-house/181873/", source: EC, checked: D,
  },
  {
    id: "java-cat", name: "Java Cat", need: "food", kind: "Cafe", tie: "owned", proof: "confirmed",
    about: "East side cafe where an LGBTQ+ 50+ coffee group meets at 2 pm on the first and third Tuesdays.",
    why: "LGBTQ+ owned, and a regular meeting spot.",
    address: "4221 Lien Rd", lat: 43.12118, lng: -89.31095, source: OR, checked: D,
  },
  {
    id: "dvino", name: "D'Vino", need: "food", kind: "Italian", tie: "owned", proof: "listed",
    about: "Small Italian plates and wine, next door to Woof's.",
    why: "LGBTQ+ owned.",
    address: "116 King St", lat: 43.07478, lng: -89.38078, phone: "608-285-9021", url: "https://www.visitmadison.com/listings/dvino/184795/", source: EC, checked: D,
  },
  {
    id: "square-wine", name: "Square Wine Co.", need: "food", kind: "Wine bar and shop", tie: "owned", proof: "confirmed",
    about: "Wine from small family growers. It's on the Capitol Square.",
    why: "LGBTQ+ and woman owned.",
    address: "1 E Main St", lat: 43.07391, lng: -89.383, phone: "608-819-6191", url: "https://www.visitmadison.com/listings/square-wine-co/184887/", source: { label: "Destination Madison", url: "https://www.visitmadison.com/listings/square-wine-co/184887/" }, checked: D,
  },
  {
    id: "old-fashioned", name: "The Old Fashioned", need: "food", kind: "Wisconsin food", tie: "owned", proof: "listed",
    about: "Where to take someone who has never had cheese curds. On the Capitol Square.",
    why: "LGBTQ+ owned.",
    url: "https://www.visitmadison.com/listings/the-old-fashioned-tavern-%26-restaurant/176577/", source: IG, checked: D,
  },
  {
    id: "willalbys", name: "Willalby's Cafe", need: "food", kind: "Diner", tie: "owned", proof: "listed",
    about: "Willy Street breakfast spot recommended by queer locals.",
    why: "LGBTQ+ owned.", source: IG, checked: D,
  },
  {
    id: "green-owl", name: "Green Owl", need: "food", kind: "Vegan", tie: "owned", proof: "listed",
    about: "All-vegan cafe known for its wings.", why: "Queer owned.", source: EC, checked: D,
  },
  {
    id: "heritage-tavern", name: "Heritage Tavern", need: "food", kind: "Farm-to-table", tie: "owned", proof: "listed",
    about: "A nicer dinner downtown, with food from local farms.", why: "Queer owned.", source: EC, checked: D,
  },
  {
    id: "michaels-custard", name: "Michael's Frozen Custard", need: "food", kind: "Dessert", tie: "owned", proof: "listed",
    about: "Frozen custard, plus burgers and hot dogs.", why: "Queer owned.", source: EC, checked: D,
  },
  {
    id: "lacys", name: "Lacy's Cafe", need: "food", kind: "Cafe", tie: "welcoming", proof: "listed",
    about: "Small cafe with coffee, egg sandwiches and cake.", why: DM_WHY, source: DM, checked: D,
  },
  {
    id: "bubbling-teapot", name: "The Bubbling Teapot", need: "food", kind: "Tea", tie: "welcoming", proof: "listed",
    about: "Bubble tea on East Johnson Street.", why: DM_WHY, source: DM, checked: D,
  },
  {
    id: "shop-by-ebns", name: "The Shop by EBNS", need: "food", kind: "Cafe", tie: "welcoming", proof: "listed",
    about: "Coffee, chai and pastries a block from the Memorial Union. They also sell handmade things.",
    why: "On the city tourism office's list of LGBTQ+ owned and friendly businesses in May 2026.",
    address: "626 Langdon St", lat: 43.07584, lng: -89.39591, url: "https://www.visitmadison.com/listings/the-shop-by-ebns/185647/",
    source: { label: "Destination Madison", url: "https://madison.com/life-entertainment/community/article_8c061ef7-905a-5d6b-9265-0512d63cb163.html" }, checked: D,
  },
  {
    id: "caracas", name: "Caracas Empanadas", need: "food", kind: "Food truck", tie: "welcoming", proof: "listed",
    about: "Venezuelan empanadas from a food truck. Check where it's parked first.", why: DM_WHY, source: DM, checked: D,
  },
  {
    id: "madison-eats-tour", name: "Madison Eats LGBTQ+ Food Tour", need: "food", kind: "Walking tour", tie: "welcoming", proof: "listed",
    about: "A guide walks you between LGBTQ+ owned food spots and tells you the history. You have to request it.",
    why: "A tour built around LGBTQ+ owned businesses.", source: EC, checked: D,
  },
  {
    id: "rigby", name: "The Rigby Pub & Grill", need: "food", kind: "Pub", tie: "welcoming", proof: "listed",
    about: "Pub just off the Capitol Square.",
    why: "Has hosted the Lesbian Pop Up Bar.",
    address: "119 E Main St", lat: 43.07482, lng: -89.38154, source: { label: "Isthmus", url: "https://isthmus.com/events/lesbian-pop-up-bar-rigby/" }, checked: D,
  },
  {
    id: "mother-fools", name: "Mother Fool's Coffeehouse", need: "food", kind: "Cafe", tie: "welcoming", proof: "listed",
    about: "On Willy Street since 1994. The baked goods are vegan, and there's live music some nights.", why: "It isn't an LGBTQ+ place. It was listed as queer friendly in the first version of this guide.",
    address: "1101 Williamson St", lat: 43.082, lng: -89.36599, phone: "608-259-1301", url: "https://motherfools.com", checked: D,
  },
  {
    id: "leopolds", name: "Leopold's Books Bar Caffè", need: "food", kind: "Bookstore bar", tie: "welcoming", proof: "pick",
    about: "I love to catch up with a friend at Leopold's over a specialty coffee and then browse the books. It's near campus.", why: PICK_WHY,
    address: "1301 Regent St", lat: 43.06768, lng: -89.4074, checked: D,
  },
  {
    id: "ancora", name: "Ancora Cafe + Bakery", need: "food", kind: "Cafe", tie: "welcoming", proof: "pick",
    about: "I love to go to Ancora to catch up on schoolwork and have great coffee. They're on King Street and University Avenue.", why: PICK_WHY, checked: D,
  },

  // Shops and art
  {
    id: "room-of-ones-own", name: "A Room of One's Own", need: "shop", kind: "Bookstore", tie: "owned", proof: "listed",
    about: "Feminist bookstore with a big LGBTQ+ section. Authors come through a lot.",
    why: "Queer and trans owned.",
    address: "2717 Atwood Ave", lat: 43.09384, lng: -89.34439, url: "https://roomofonesown.com/", source: OL, checked: D,
  },
  {
    id: "stageq", name: "StageQ", need: "shop", kind: "Theater", tie: "space", proof: "confirmed",
    about: "Volunteers put on queer theater at the Bartell. CapitalQ, their festival of new plays, is in June. You pay what you can on a sliding scale.",
    why: "Stages work by queer artists.",
    address: "113 E Mifflin St", lat: 43.07665, lng: -89.38359, url: "https://www.stageq.org/", source: OL, checked: D,
  },
  {
    id: "big-gay-market", name: "The Big Gay Market", need: "shop", kind: "Makers market", tie: "space", proof: "confirmed",
    about: "Queer artists sell their work here a few times a year. The same people run the Big Gay Prom. The location changes.",
    why: "Run for and stocked by LGBTQ+ artists.",
    url: "https://linktr.ee/thebiggaymarket", source: OL, checked: D,
  },
  {
    id: "communication", name: "Communication", need: "shop", kind: "Arts space", tie: "welcoming", proof: "confirmed",
    about: "Sober and all ages. They have shows, open mics and knit nights, and you need to wear a mask inside. Moved to Commercial Avenue in 2025.",
    why: "Our Lives magazine called it a queer-friendly sober venue in 2019.",
    address: "1741 Commercial Ave", lat: 43.10676, lng: -89.36205, url: "https://www.communicationmadison.com/", source: { label: "Our Lives magazine", url: "https://ourliveswisconsin.com/communication-marks-one-year-anniversary-of-queer-friendly-sober-venue-space-with-two-day-celebration/page/2/" }, checked: "2026-12-30",
  },
  {
    id: "fromagination", name: "Fromagination", need: "shop", kind: "Cheese shop", tie: "owned", proof: "listed",
    about: "Cheese shop on the Capitol Square. They make sandwiches too.",
    why: "Queer owned.",
    url: "https://www.visitmadison.com/listings/fromagination/175397/", source: EC, checked: D,
  },
  {
    id: "curious-crafter", name: "The Curious Crafter", need: "shop", kind: "Craft studio", tie: "welcoming", proof: "listed",
    about: "Pick a craft project and make it there, or take the kit home. On Cottage Grove Road.", why: DM_WHY,
    address: "4678 Cottage Grove Rd", lat: 43.08428, lng: -89.30156, url: "https://www.visitmadison.com/listings/the-curious-crafter/185599/", source: DM, checked: D,
  },
  {
    id: "wisco-home-goods", name: "Wisco Home Goods", need: "shop", kind: "Home and gifts", tie: "welcoming", proof: "listed",
    about: "Hand-poured candles and body care. You can take a candle-making class.", why: DM_WHY, url: "https://www.visitmadison.com/listings/wisco-home-goods/185713/", source: DM, checked: D,
  },
  {
    id: "kylees", name: "Kylee's Gift Cottage", need: "shop", kind: "Gifts", tie: "welcoming", proof: "listed",
    about: "Sells art and gifts by about 30 local artists. It's in Middleton, not Madison.", why: DM_WHY, source: DM, checked: D,
  },
  {
    id: "earthwise-pet", name: "EarthWise Pet", need: "shop", kind: "Pet supplies", tie: "welcoming", proof: "listed",
    about: "Pet food and grooming. You can wash your dog yourself. More than one location.", why: DM_WHY,
    url: "https://madison.earthwisepet.com/madison/", source: DM, checked: D,
  },
  {
    id: "bad-dog-frida", name: "Bad Dog Frida", need: "shop", kind: "Pet supplies", tie: "owned", proof: "listed",
    about: "Pet accessories near Atwood.", why: "Lesbian owned, as of 2024.", source: DC, checked: D,
  },
  {
    id: "fiddlesticks", name: "Fiddlesticks Knits", need: "shop", kind: "Yarn shop", tie: "owned", proof: "listed",
    about: "Yarn shop.", why: "Queer owned, as of 2024.",
    source: { label: "Once Upon a Journey", url: "https://onceuponajrny.com/queer-lesbian-madison/" }, checked: D,
  },
  {
    id: "wildewood", name: "Wildewood", need: "shop", kind: "Plants", tie: "welcoming", proof: "listed",
    about: "Houseplants, at Hilldale.", why: "It isn't an LGBTQ+ place. It was listed as queer friendly in the first version of this guide.", checked: D,
  },

  // Find my people
  {
    id: "outreach", name: "OutReach LGBTQ+ Community Center", need: "people", kind: "Community center", tie: "space", proof: "confirmed",
    about: "If you don't know where to start, start here. They run support groups and trans and elder services, and they help with housing and harm reduction. They put on the Magic Pride Festival every August.",
    why: "Madison's LGBTQ+ community center.",
    notice: "Closed for its move until February 1, 2027, when it opens at this new address. Some groups are meeting online or elsewhere until then.",
    address: "1342 Dewey Ct", lat: 43.0864, lng: -89.3628, phone: "608-255-8582", url: "https://www.outreachmadisonlgbt.org/", source: OR, checked: D,
  },
  {
    id: "gscc", name: "Gender and Sexuality Campus Center", need: "people", kind: "Campus center", tie: "space", proof: "confirmed",
    about: "Room 137 in the Red Gym. They have a queer library, and they give out scholarships. Check their calendar for discussion groups.",
    why: "Supports LGBTQ+ students, staff and allies.",
    address: "716 Langdon St", lat: 43.07587, lng: -89.39765, url: "https://lgbt.wisc.edu/", source: { label: "UW–Madison", url: "https://students.wisc.edu/make-a-gift/gender-sexuality-campus-center/" }, checked: D,
  },
  {
    id: "pride-society", name: "The Pride Society", need: "people", kind: "Student group", tie: "space", proof: "listed",
    about: "Around since 1983. They throw Pride Prom, a substance-free dance with drag.",
    why: "LGBTQ+ student organization.", url: "https://lgbt.wisc.edu/get-involved/student-orgs/", source: DC, checked: D,
  },
  {
    id: "qtpoc", name: "Queer and Trans People of Color", need: "people", kind: "Student group", tie: "space", proof: "listed",
    about: "A UW–Madison group run by and for LGBTQ+ people of color.",
    why: "LGBTQ+ student organization.", url: "https://lgbt.wisc.edu/identity-community/qtpoc/", source: DC, checked: D,
  },
  {
    id: "qgrads", name: "QGrads", need: "people", kind: "Student group", tie: "space", proof: "listed",
    about: "For LGBTQ+ grad students at UW–Madison who want to meet each other.",
    why: "LGBTQ+ student organization.", url: "https://lgbt.wisc.edu/get-involved/student-orgs/", source: { label: "UW–Madison", url: "https://lgbt.wisc.edu/get-involved/student-orgs/" }, checked: D,
  },
  {
    id: "queer-in-business", name: "Queer in Business", need: "people", kind: "Student group", tie: "space", proof: "listed",
    about: "Socials and career events. You don't have to be a business student.",
    why: "LGBTQ+ student organization.", url: "https://lgbt.wisc.edu/get-involved/student-orgs/", source: { label: "UW–Madison", url: "https://lgbt.wisc.edu/get-involved/student-orgs/" }, checked: D,
  },
  {
    id: "mata", name: "Madison Area Transgender Association", need: "people", kind: "Support group", tie: "space", proof: "confirmed",
    about: "Peer group on Zoom, first and third Saturdays 3–5 pm and second Fridays 7–9 pm. Email leom@lgbtoutreach.org for the link.",
    why: "Run by and for trans people, through OutReach.", url: OR.url, source: OR, checked: D,
  },
  {
    id: "gay-gray-beyond", name: "Gay, Gray and Beyond", need: "people", kind: "50+ group", tie: "space", proof: "confirmed",
    about: "LGBTQ+ elders get together to talk at the Madison Senior Center, second and fourth Thursdays 2–4 pm.",
    why: "Part of the LGBTQ+ 50+ Alliance.",
    address: "330 W Mifflin St", lat: 43.0731, lng: -89.38885, url: OR.url, source: OR, checked: D,
  },
  {
    id: "teens-like-us", name: "Teens Like Us", need: "people", kind: "Youth group", tie: "space", proof: "listed",
    about: "Free group for LGBTQ+ and questioning teens ages 13–18, at Briarpatch Youth Services.",
    why: "Made for LGBTQ+ teens.", url: "https://youthsos.org/", source: { label: "City Cast Madison", url: "https://madison.citycast.fm/madison-explained/madison-organizations-transgender-rights" }, checked: D,
  },
  {
    id: "gsafe", name: "GSAFE", need: "people", kind: "Youth advocacy", tie: "space", proof: "listed",
    about: "Works with LGBTQ+ students, GSA clubs and teachers around Wisconsin.",
    why: "Works for LGBTQ+ youth.", url: "https://www.gsafewi.org/", source: { label: "City Cast Madison", url: "https://madison.citycast.fm/madison-explained/madison-organizations-transgender-rights" }, checked: D,
  },
  {
    id: "proud-theater", name: "Proud Theater", need: "people", kind: "Youth theater", tie: "space", proof: "listed",
    about: "Theater for LGBTQ+ and allied young people.", why: "Made for LGBTQ+ youth.", source: DM, checked: D,
  },
  {
    id: "gay-hockey", name: "Madison Gay Hockey Association", need: "people", kind: "Sports", tie: "space", proof: "listed",
    about: "One of the biggest LGBTQ+ rec hockey leagues anywhere. Beginners play too.",
    why: "Founded for LGBTQ+ players.", source: { label: "PBS Wisconsin", url: "https://pbswisconsin.org/wisconsin-pride/more-stories/queer-athletics-community-building/" }, checked: D,
  },
  {
    id: "minotaurs", name: "Madison Minotaurs Rugby", need: "people", kind: "Sports", tie: "space", proof: "listed",
    about: "Gay-inclusive rugby club.", why: "For LGBTQ+ players and allies.", source: DC, checked: D,
  },
  {
    id: "badgerland-softball", name: "Badgerland Softball League", need: "people", kind: "Sports", tie: "space", proof: "listed",
    about: "Local LGBTQ+ softball league.", why: "LGBTQ+ league.", source: { label: "US Gay Sports Network", url: "https://www.usgsn.com/madison" }, checked: D,
  },
  {
    id: "perfect-harmony", name: "Perfect Harmony Chorus", need: "people", kind: "Choir", tie: "space", proof: "confirmed",
    about: "Chorus for tenors, baritones and basses of any gender. More than 25 years old.",
    why: "Madison's LGBTQ+ and ally chorus.", url: "https://perfectharmonychorus.org/", source: { label: "Perfect Harmony", url: "https://perfectharmonychorus.org/" }, checked: D,
  },
  {
    id: "books-to-prisoners", name: "LGBT Books to Prisoners", need: "people", kind: "Volunteering", tie: "space", proof: "listed",
    about: "Mails free books to LGBTQ+ people in prison all over the country. You can volunteer.",
    why: "Serves LGBTQ+ people in prison.", source: DC, checked: D,
  },
  {
    id: "trans-law-help", name: "Trans Law Help Wisconsin", need: "people", kind: "Legal help", tie: "space", proof: "listed",
    about: "Volunteers who help you change your legal name and gender marker.",
    why: "Serves trans people in Wisconsin.", source: EC, checked: D,
  },
  {
    id: "our-lives", name: "Our Lives magazine", need: "people", kind: "News", tie: "space", proof: "confirmed",
    about: "Madison's LGBTQ+ magazine. Their events calendar is the best place to look for plans.",
    why: "LGBTQ+ publication.", url: "https://ourliveswisconsin.com/", source: OL, checked: D,
  },
  {
    id: "history-project", name: "Wisconsin LGBTQ History Project", need: "people", kind: "History", tie: "space", proof: "confirmed",
    about: "Keeps an archive of queer Wisconsin history and leads walking tours.",
    why: "Preserves LGBTQ+ history.", url: "https://www.wislgbthistory.com/", source: DC, checked: D,
  },
  {
    id: "brittingham-park", name: "Brittingham Park", need: "people", kind: "Park", tie: "welcoming", proof: "confirmed",
    about: "Park on Monona Bay. Good for a picnic.", why: "The MAGIC Picnic was held here for years and became Madison's Pride celebration.", source: { label: "Wisconsin Historical Society", url: "https://wisconsinhistory.org/Records/Property/HI122079" }, checked: "2026-12-30",
  },

  // Health
  {
    id: "planned-parenthood-south", name: "Planned Parenthood, Madison South", need: "health", kind: "Clinic", tie: "welcoming", proof: "confirmed",
    about: "Hormone therapy, HIV and STI testing, PrEP and birth control. Financial help may be available if you're uninsured.",
    why: "Offers gender-affirming care.",
    address: "2222 S Park St", lat: 43.04154, lng: -89.39411, phone: "844-493-1052",
    url: "https://www.plannedparenthood.org/health-center/wisconsin/madison/53713/madison-south-health-center-3937-91860/gender-affirming-care",
    source: { label: "Planned Parenthood", url: "https://www.plannedparenthood.org/health-center/wisconsin/madison/53713/madison-south-health-center-3937-91860/gender-affirming-care" }, checked: D,
  },
  {
    id: "planned-parenthood-east", name: "Planned Parenthood, Madison East", need: "health", kind: "Clinic", tie: "welcoming", proof: "listed",
    about: "Sexual and reproductive health care on the east side. Call first to check which services this location offers.",
    why: "Listed as offering gender-affirming hormone therapy.",
    address: "3706 Orin Rd", lat: 43.12309, lng: -89.32457, phone: "844-493-1052", url: "https://www.plannedparenthood.org/planned-parenthood-wisconsin",
    source: { label: "Yelp", url: "https://www.yelp.com/biz/planned-parenthood-madison-east-health-center-madison" }, checked: D,
  },
  {
    id: "vivent-health", name: "Vivent Health", need: "health", kind: "HIV care and testing", tie: "welcoming", proof: "confirmed",
    about: "Free, confidential HIV and STI testing, PrEP and ongoing HIV care. Call to book an appointment.",
    why: "Specializes in HIV prevention and care.",
    address: "600 Williamson St, Suite H", lat: 43.07623, lng: -89.37534, phone: "608-252-6540",
    source: { label: "CDC", url: "https://npin.cdc.gov/organization/vivent-health-9" }, checked: D,
  },
  {
    id: "uhs", name: "University Health Services", need: "health", kind: "Student clinic", tie: "welcoming", proof: "confirmed",
    about: "For UW–Madison students: hormone therapy by informed consent, letters for surgery or documents, and counselors with experience in trans health.",
    why: "Has a dedicated trans health program.",
    address: "333 East Campus Mall", lat: 43.07247, lng: -89.39897, phone: "608-265-5600", url: "https://www.uhs.wisc.edu/medical/trans-health/",
    source: { label: "UHS", url: "https://www.uhs.wisc.edu/medical/trans-health/" }, checked: D,
  },
  {
    id: "sex-out-loud", name: "Sex Out Loud", need: "health", kind: "Peer education", tie: "welcoming", proof: "confirmed",
    about: "Students run it. You can get free safer sex supplies and talk to a peer counselor confidentially. There's a library too. Suite 3143.",
    why: "LGBTQ+ inclusive sex education.",
    address: "333 East Campus Mall", lat: 43.07247, lng: -89.39897, phone: "608-890-2138", url: "https://www.sexoutloud.org/",
    source: { label: "Sex Out Loud", url: "https://www.sexoutloud.org/" }, checked: D,
  },
  {
    id: "path-clinic", name: "UW Health PATH Clinic", need: "health", kind: "Youth clinic", tie: "welcoming", proof: "confirmed",
    about: "UW Health's clinic for transgender children and teens.",
    why: "Specializes in care for trans youth.",
    notice: "Stopped prescribing puberty blockers and hormones to anyone under 18 in January 2026. As of June it had no plans to restart. Families can ask OutReach about other options.",
    url: "https://www.uwhealth.org/services/gender-services",
    source: { label: "The Cap Times", url: "https://captimes.com/news/health/dane-county-urges-uw-health-to-restore-transgender-youth-care/article_e5d5062d-830e-4767-b26d-1a67950a9ee9.html" }, checked: D,
  },

  // Faith
  faith("beth-israel", "Beth Israel Center", "Jewish, Conservative", "1406 Mound St", 43.06536, -89.40942, "bethisraelcenter.org", "Conservative synagogue near campus."),
  faith("shaarei-shamayim", "Shaarei Shamayim", "Jewish, Reconstructionist", "900 University Bay Dr", 43.07589, -89.43435, "shamayim.org", "Reconstructionist congregation that meets at First Unitarian Society."),
  faith("temple-beth-el", "Temple Beth El", "Jewish, Reform", "2702 Arbor Dr", 43.0565, -89.42803, "tbemadison.org", "Reform synagogue on the near west side."),
  faith("madison-sufis", "Madison Sufis", "Sufi", "302 E Gorham St", 43.07978, -89.3847, "madisonsufis.com", "Sufi community downtown."),
  faith("first-unitarian", "First Unitarian Society", "Unitarian Universalist", "900 University Bay Dr", 43.07589, -89.43435, "fusmadison.org", "Unitarian Universalist congregation near campus."),
  faith("james-reeb", "James Reeb Congregation", "Unitarian Universalist", "2146 E Johnson St", 43.09755, -89.35802, undefined, "Unitarian Universalist congregation on the east side."),
  faith("prairie-uu", "Prairie Society", "Unitarian Universalist", "2010 Whenona Dr", 43.03274, -89.44865, "uuprairie.org", "Unitarian Universalist society on the southwest side."),
  faith("crossing", "The Crossing", "Campus ministry", "1127 University Ave", 43.07327, -89.40463, "thecrossinguw.org", "Inclusive campus ministry open to many faiths."),
  faith("pres-house", "Pres House", "Campus ministry", "731 State St", 43.07488, -89.39795, "preshouse.org", "Presbyterian campus church and student apartments."),
  faith("first-congregational", "First Congregational", "United Church of Christ", "1609 University Ave", 43.07337, -89.41405, "firstcongmadison.org", "Open and affirming church near campus."),
  faith("orchard-ridge", "Orchard Ridge", "United Church of Christ", "1501 Gilbert Rd", 43.03678, -89.47335, "orucc.org", "Church on the southwest side."),
  faith("plymouth", "Plymouth", "United Church of Christ", "2401 Atwood Ave", 43.09368, -89.34691, "pcucc.org", "Church in the Atwood neighborhood."),
  faith("christian-community", "Madison Christian Community", "Lutheran and United Church of Christ", "7118 Old Sauk Rd", 43.07541, -89.50559, "madisonchristiancommunity.org", "Advent Lutheran and Community of Hope share this west side space."),
  faith("bethany", "Bethany", "United Methodist", "3910 Mineral Point Rd", 43.0608, -89.44102, "bethanymadison.org", "Methodist church on the west side."),
  faith("first-methodist", "First United Methodist", "United Methodist", "203 Wisconsin Ave", 43.07628, -89.38617, "fumc.org", "Downtown Methodist church."),
  faith("sherman", "Sherman Church", "United Methodist", "3705 N Sherman Ave", 43.13368, -89.36336, "shermanavenueumc.org", "Methodist church on the north side."),
  faith("bethel", "Bethel", "Lutheran", "312 Wisconsin Ave", 43.07693, -89.38719, "bethel-madison.org", "Downtown Lutheran church."),
  faith("good-shepherd", "Good Shepherd", "Lutheran", "5701 Raymond Rd", 43.03183, -89.47687, "gslcwi.com", "Lutheran church on the southwest side."),
  faith("lake-edge", "Lake Edge", "Lutheran", "4032 Monona Dr", 43.08182, -89.32418, "lelc.org", "Lutheran church on the east side."),
  faith("midvale", "Midvale Community", "Lutheran", "4329 Tokay Blvd", 43.05347, -89.44989, "midvalelutheran.org", "Lutheran church on the west side."),
  faith("st-marks", "St. Mark's", "Lutheran", "605 Spruce St", 43.05288, -89.39233, "stmarksmadison.org", "Lutheran church on the south side."),
  faith("st-johns", "St. John's", "Lutheran", "1127 University Ave", 43.07327, -89.40463, "stjohnsmadison.org", "Downtown church listed as meeting at The Crossing for now. Check the address before you go."),
  faith("covenant", "Covenant", "Presbyterian", "326 S Segoe Rd", 43.06221, -89.45812, "covenantmadison.org", "Presbyterian church on the west side."),
  faith("first-baptist", "First Baptist", "American Baptist", "518 N Franklin Ave", 43.07299, -89.43633, "firstbaptistmadison.org", "Progressive Baptist church on the near west side."),
  faith("grace-episcopal", "Grace Episcopal", "Episcopal", "116 W Washington Ave", 43.07382, -89.38552, "gracechurchmadison.org", "Church on the Capitol Square."),
];

// Shown on the About page, so people don't go looking for places that are gone.
export const CLOSED = [
  { name: "Bernell's", when: "Closed December 2026", url: "https://ibmadison.com/lgbtq-owned-bernells-sports-bar-to-close/" },
  { name: "Delta Beer Lab", when: "Closed October 25, 2026", url: "https://ourliveswisconsin.com/article/delta-beer-lab-to-close-oct-25-ending-nearly-eight-years-of-beer-and-community-building/" },
  { name: "Daisy Café & Cupcakery", when: "Closed August 26, 2024", url: "https://www.wmtv15news.com/2024/08/05/daisy-cafe-cupcakery-close-after-15-years/" },
];

export const placeById = (id: string) => PLACES.find((p) => p.id === id);

export const directions = (p: Place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${p.name}${p.address ? `, ${p.address}` : ""}, Madison, WI`
  )}`;

export const prettyDate = (iso: string, es = false) => {
  const [y, m, d] = iso.split("-").map(Number);
  if (es) return `${d} de ${["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][m - 1]} de ${y}`;
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
};
