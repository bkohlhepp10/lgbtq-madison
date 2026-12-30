// The walking tour, in walking order. Dates come from the Wisconsin LGBTQ
// History Project (CC BY-NC-SA 4.0). The writing is our own.
export type Stop = {
  id: string; title: string; address: string; lat: number; lng: number;
  years: string; story: string[]; today: string;
  source: { label: string; url: string }; place?: string;
};
const WHP = "Wisconsin LGBTQ History Project";

export const TOUR: Stop[] = [
  {
    id: "hotel-washington", title: "The Hotel Washington", address: "636 W Washington Ave", lat: 43.06808, lng: -89.39364, years: "1979–1996",
    story: [
      "Rodney Scheel opened Rod's in the basement here in July 1979. It was a leather and Levi's bar, and men came from around the region for it. Later, people danced upstairs at the New Bar and ate at Café Palms.",
      "On February 18, 1996, a fire destroyed the whole building. Madison lost its best-known gay landmark in one night.",
    ],
    today: "The hotel is gone. The Creative Company, a marketing agency, now has its office on this block.",
    source: { label: WHP, url: "https://www.wislgbthistory.com/places/places-directory/rods" },
  },
  {
    id: "121-w-main", title: "Five bars, one address", address: "121 W Main St", lat: 43.07275, lng: -89.3845, years: "1996–2004",
    story: [
      "Three months after the fire, a new bar called R Place opened here. By the end of the year it had closed.",
      "Four more LGBTQ+ bars followed at the same address: Scandals, Kirby's Klub, Millenium and the Rainbow Room. Millenium lasted only a few weeks. The Rainbow Room made it about five years.",
    ],
    today: "Look two doors over for the bar that outlasted them all. It's your next stop.",
    source: { label: WHP, url: "https://archive.wislgbthistory.com/business/bars/rainbow-room.htm" },
  },
  {
    id: "shamrock", title: "The Shamrock", address: "117 W Main St", lat: 43.07282, lng: -89.3844, years: "1985–now",
    story: [
      "The Shamrock has been a gay bar since 1985. It was already here when the Hotel Washington burned, and it's still open.",
      "This block had history before that too. From 1977 to about 1983, a dance club called Going My Way stood at number 111. Its ads called it Madison's newest and biggest gay bar.",
    ],
    today: "Still open. Go in and say hi.",
    source: { label: WHP, url: "https://archive.wislgbthistory.com/business/bars/going-my-way.htm" }, place: "shamrock",
  },
  {
    id: "rigby", title: "The Dangle Lounge", address: "119 E Main St", lat: 43.07482, lng: -89.38154, years: "1963–1982",
    story: [
      "Gay people were meeting at this address before Stonewall. The archive lists Lombardo's Piano Lounge here from 1963, then the Dangle Lounge from 1966 to 1982.",
      "Wisconsin had no gay rights law for almost all of that time. It passed the first one in the country in 1982, the Dangle's last year.",
    ],
    today: "It's now the Rigby, which has hosted the Lesbian Pop Up Bar.",
    source: { label: WHP, url: "https://archive.wislgbthistory.com/business/bars-wis.htm" }, place: "rigby",
  },
  {
    id: "woofs", title: "Woof's", address: "114 King St", lat: 43.0747, lng: -89.38092, years: "2008–now",
    story: [
      "Woof's opened in 2008 as a gay sports bar, and it's a home for the bear and leather crowd that once filled Rod's.",
      "D'Vino next door is LGBTQ+ owned too.",
    ],
    today: "Still open, with a patio when it's warm.",
    source: { label: "Our Lives magazine", url: "https://ourliveswisconsin.com/article/queer-owned-wisconsin-venues-directory/" }, place: "woofs",
  },
  {
    id: "cardinal", title: "The Cardinal Bar", address: "418 E Wilson St", lat: 43.07536, lng: -89.3774, years: "1974–2017, 2023–now",
    story: [
      "Ricardo Gonzalez, who was born in Cuba, opened the Cardinal in December 1974 as a gay Latin club. For years it was the place to dance.",
      "It closed in 2017 after more than four decades. In 2023, new owners brought it back.",
    ],
    today: "Open again, with Latin nights and live music. A good place to end your walk.",
    source: { label: WHP, url: "https://www.wislgbthistory.com/places/places-directory/cardinal-bar" }, place: "cardinal-bar",
  },
];
