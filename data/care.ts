// Places to get care, for the "Get care" page. Every answer comes from the
// source listed with it. "ask" means the source doesn't say: never guess.
// After calling a clinic, update the answers and set `called` to the date.
export type Answer = "yes" | "no" | "ask";
export type CareNeed = "testing" | "prep" | "hormones" | "therapy";

export type Care = {
  id: string;
  name: string;
  offers: CareNeed[];
  students?: boolean;
  address: string;
  lat: number;
  lng: number;
  phone?: string;
  url?: string;
  lowCost: Answer; // free or low cost
  uninsured: Answer; // sees people with no insurance
  walkIn: Answer;
  spanish: Answer; // Spanish-speaking staff or an interpreter
  cost: string;
  gettingIn: string;
  hours?: string;
  note?: string;
  sources: { label: string; url: string }[];
  checked: string; // when we read the sources
  called?: string; // when someone called and confirmed the answers
  days?: number; // days until a new patient's first appointment, from the call
  bus?: string; // weekday bus routes within a short walk, from Metro's December 2026 timetables
};

const D = "2026-12-30";
const DHS = { label: "Wisconsin health department, June 2026", url: "https://www.dhs.wisconsin.gov/publications/p01180.pdf" };
const LIVES = { label: "Our Lives magazine", url: "https://ourliveswisconsin.com/article/2025-lgbtq-health-services-directory-mental-health/" };

export const CARE_NEEDS: { id: CareNeed; label: string; about: string }[] = [
  { id: "testing", label: "HIV and STI testing", about: "Find out your status, or check in regularly." },
  { id: "prep", label: "PrEP", about: "Medicine that prevents HIV before you're exposed." },
  { id: "hormones", label: "Hormones", about: "Gender-affirming hormone therapy." },
  { id: "therapy", label: "Therapy", about: "Counseling and mental health care." },
];

export const CARE: Care[] = [
  {
    id: "public-health", name: "Public Health Madison & Dane County", offers: ["testing", "prep"],
    address: "2705 E Washington Ave, 2nd floor", lat: 43.10223, lng: -89.34639, phone: "608-243-0411", url: "https://publichealthmdc.com/your-health/sexual-health",
    bus: "A, B, D", lowCost: "yes", uninsured: "yes", walkIn: "no", spanish: "yes",
    cost: "Free or low cost, based on income. No visit costs more than $90, and nobody is turned away. You don't need ID or proof of income.",
    gettingIn: "Book online or by phone, 8–10 am on weekdays. A few same-day spots open around 8:15 am, except Tuesdays.",
    hours: "Monday and Thursday 8:30–4, Wednesday 9:30–4, Friday 8:30–12:30",
    note: "For PrEP, they help you find someone to prescribe it, with or without insurance. They take BadgerCare but not private insurance. You don't need to be a citizen.",
    sources: [{ label: "Public Health Madison & Dane County", url: "https://publichealthmdc.com/your-health/sexual-health" }], checked: D,
  },
  {
    id: "vivent", name: "Vivent Health", offers: ["testing", "prep"],
    address: "600 Williamson St, Suite H", lat: 43.07623, lng: -89.37534, phone: "608-252-6540",
    bus: "C, 38", lowCost: "yes", uninsured: "yes", walkIn: "no", spanish: "yes",
    cost: "HIV and STI tests are free. Other care is on a sliding scale, and there's help paying for PrEP if you're uninsured.",
    gettingIn: "Call for an appointment.", hours: "Weekdays 8:30–5",
    note: "Also treats people living with HIV.",
    sources: [{ label: "CDC", url: "https://npin.cdc.gov/organization/vivent-health-9" }, DHS], checked: D,
  },
  {
    id: "pp-south", name: "Planned Parenthood, Madison South", offers: ["testing", "prep", "hormones"],
    address: "2222 S Park St, Suite 210", lat: 43.04154, lng: -89.39411, phone: "844-493-1052",
    url: "https://www.plannedparenthood.org/health-center/wisconsin/madison/53713/madison-south-health-center-3937-91860/gender-affirming-care",
    bus: "B, G, H, O", lowCost: "ask", uninsured: "yes", walkIn: "no", spanish: "ask",
    cost: "Hormone visits run $80 to $150, and payment plans are possible. You may qualify for help if you're uninsured, so ask about the cost of testing and PrEP.",
    gettingIn: "Book an appointment. Some people start hormones the same day as their first visit, which takes about an hour.",
    hours: "Monday and Thursday 11–7, Tuesday and Friday 9–5",
    sources: [{ label: "Planned Parenthood", url: "https://www.plannedparenthood.org/planned-parenthood-wisconsin/patients/visiting-and-payment-information/gaht-inperson-information-english" }, DHS], checked: D,
  },
  {
    id: "pp-east", name: "Planned Parenthood, Madison East", offers: ["prep"],
    address: "3706 Orin Rd", lat: 43.12309, lng: -89.32457, phone: "844-493-1052", url: "https://www.plannedparenthood.org/planned-parenthood-wisconsin",
    bus: "L", lowCost: "ask", uninsured: "yes", walkIn: "no", spanish: "ask",
    cost: "You can pay for yourself if you're uninsured. Ask what it costs.",
    gettingIn: "Book an appointment. HIV and PrEP visits can take longer to get here than at Madison South.",
    hours: "Weekdays 8–5", sources: [DHS], checked: D,
  },
  {
    id: "uhs", name: "University Health Services", offers: ["testing", "prep", "hormones", "therapy"], students: true,
    address: "333 East Campus Mall", lat: 43.07247, lng: -89.39897, phone: "608-265-5600", url: "https://www.uhs.wisc.edu/medical/trans-health/",
    bus: "A, B, C, D, F, R, 28, 38", lowCost: "yes", uninsured: "yes", walkIn: "ask", spanish: "ask",
    cost: "No charge for HIV testing or PrEP visits. You pay for medicine, or your insurance does.",
    gettingIn: "Call for an appointment.", hours: "Weekdays 8:30–5, opening at 9 on Wednesday",
    note: "Hormones are by informed consent, so you don't need a therapist's letter.",
    sources: [{ label: "UHS", url: "https://www.uhs.wisc.edu/medical/trans-health/" }, DHS], checked: D,
  },
  {
    id: "uw-health", name: "UW Health Medical Specialties", offers: ["prep"],
    address: "600 Highland Ave", lat: 43.07716, lng: -89.42917, phone: "608-576-1537",
    bus: "C", lowCost: "ask", uninsured: "ask", walkIn: "ask", spanish: "ask",
    cost: "Takes BadgerCare, Medicare and private insurance. Sources disagree about whether they see uninsured patients.",
    gettingIn: "Call this number for a free PrEP consultation.", hours: "Weekdays 8–5",
    note: "They can help you sign up for insurance and cover prescription costs.",
    sources: [DHS, { label: "CDC", url: "https://npin.cdc.gov/organization/university-wisconsin-0" }], checked: D,
  },
  {
    id: "ghc", name: "Group Health Cooperative, Capitol Clinic", offers: ["prep"],
    address: "675 W Washington Ave", lat: 43.06765, lng: -89.39402, phone: "608-257-9700",
    lowCost: "no", uninsured: "no", walkIn: "no", spanish: "ask",
    cost: "Only for people with GHC insurance.", gettingIn: "Call for an appointment.", hours: "Monday, Tuesday and Thursday 8–7, Wednesday and Friday 8–5",
    sources: [DHS], checked: D,
  },
  {
    id: "dean", name: "Dean Clinic, Infectious Disease", offers: ["prep"],
    address: "1313 Fish Hatchery Rd", lat: 43.05158, lng: -89.39906, phone: "608-252-8020",
    bus: "O", lowCost: "ask", uninsured: "no", walkIn: "no", spanish: "ask",
    cost: "Takes BadgerCare, Medicare and private insurance.", gettingIn: "Call for an appointment.", hours: "Weekdays 8–5",
    sources: [DHS], checked: D,
  },
  {
    id: "psych-clinic", name: "Counseling Psychology Training Clinic", offers: ["therapy"],
    address: "1025 W Johnson St, Room 312", lat: 43.07209, lng: -89.40435, url: "https://counselingpsych.education.wisc.edu",
    bus: "C, D, F, J, O, R, 28, 38", lowCost: "yes", uninsured: "ask", walkIn: "ask", spanish: "ask",
    cost: "Free. Sessions are with supervised trainees at UW–Madison.", gettingIn: "Contact them through their website.",
    note: "They also write letters for gender-affirming care.",
    sources: [LIVES], checked: D,
  },
  {
    id: "community-healing", name: "Center for Community Healing", offers: ["therapy"],
    address: "301 S Bedford St, Suite 216", lat: 43.06659, lng: -89.38939, url: "https://center4communityhealing.com",
    bus: "C, 38", lowCost: "yes", uninsured: "yes", walkIn: "ask", spanish: "ask",
    cost: "Sliding scale if you pay yourself. Takes Quartz, The Alliance and Quartz Medicaid.", gettingIn: "Contact them through their website.",
    note: "A counseling center made for LGBTQ+ people, couples and families.",
    sources: [LIVES], checked: D,
  },
  {
    id: "access", name: "Access Community Health Centers, Evjue Clinic", offers: ["therapy"],
    address: "3434 E Washington Ave", lat: 43.11361, lng: -89.32985, phone: "608-443-5480", url: "https://accesscommunityhealthcenters.org/patients/payment-options/sliding-fee-discount-2/sliding-fee-discount-update/",
    bus: "A", lowCost: "yes", uninsured: "yes", walkIn: "ask", spanish: "ask",
    cost: "Flat fees based on your income. Anyone can apply for the discount.", gettingIn: "Call to become a patient.",
    note: "A general clinic with medical, dental and mental health care. Ask whether they offer PrEP or hormones.",
    sources: [{ label: "Access Community Health Centers", url: "https://accesscommunityhealthcenters.org/patients/payment-options/sliding-fee-discount-2/sliding-fee-discount-update/" }], checked: D,
  },
  {
    id: "willow", name: "Willow Counseling & Therapeutic Arts Center", offers: ["therapy"],
    address: "1137 N Sherman Ave", lat: 43.11283, lng: -89.36372, url: "https://willowcounselingandarts.com",
    bus: "D, L", lowCost: "ask", uninsured: "ask", walkIn: "ask", spanish: "ask",
    cost: "Ask what it costs and which insurance they take.", gettingIn: "Contact them through their website.",
    note: "Queer and woman owned. Specializes in LGBTQ+ care, including trans and sexual health.",
    sources: [LIVES], checked: D,
  },
];
