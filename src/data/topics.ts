import type { Provider } from '../types/provider';
import type { StandardPhoto } from '../lib/photos';
import { photos } from './photos';

// One entry per subpage. The short text shows; `folds` stay closed until asked for.
export interface Topic {
  slug: string;
  title: string;
  next: string; // the line under its name on the section page
  lead: string;
  tint: string;
  color: string;
  photo: StandardPhoto;
  call?: { label: string; href: string; note: string };
  urgent?: string;
  points: string[];
  folds: { label: string; html: string }[];
  places?: { heading: string; intro: string; match: (p: Provider) => boolean };
  also?: [string, string][];
  sources: [string, string][];
}

const C = {
  orange: { color: '#F2962E', tint: '#FDEFDC' },
  red: { color: '#D05545', tint: '#FCE8E4' },
  yellow: { color: '#D3C36C', tint: '#F8F3D6' },
  blue: { color: '#4A7AC0', tint: '#E6EFFA' },
  purple: { color: '#8A5FA6', tint: '#F1E9F6' },
};
const cdc = {
  treat: ['CDC: Treating HIV', 'https://www.cdc.gov/hiv/treatment/index.html'],
  prep: ['CDC: PrEP', 'https://www.cdc.gov/hiv/prevention/prep.html'],
  pep: ['CDC: PEP', 'https://cdc.gov/stophivtogether/hiv-prevention/pep.html'],
} satisfies Record<string, [string, string]>;
const hyacinth: [string, string] = ['Hyacinth AIDS Foundation: offices and services', 'https://www.hyacinth.org/about/'];
const vna: [string, string] = ['VNA Health Group: HIV case management', 'https://vnahg.org/hiv-aids'];
const firstCall = 'Call first. Ask who can see you soonest and what to bring.';

export const treatmentTopics: Topic[] = [
  {
    slug: 'hiv-treatment', title: 'HIV treatment', next: 'What it is, and clinics that treat HIV', ...C.orange, photo: photos.woodbridge,
    lead: 'Treatment is medicine that keeps HIV under control. Start as soon as you can. It works however long you have had HIV.',
    points: ['Most people start with pills.', 'Most people get HIV under control within six months.', "When a test can't find the virus, you won't pass HIV through sex."],
    folds: [
      { label: 'Your first visits', html: '<p>Expect blood tests, questions about your health, and a talk about which medicine fits you. Your clinic checks your blood again 2 to 8 weeks after you start.</p>' },
      { label: 'Side effects', html: '<p>Some people feel sick to their stomach, tired or dizzy, or have trouble sleeping. Tell your clinic. They can treat side effects or change your medicine.</p>' },
      { label: 'If you miss a dose', html: '<p>Take a missed pill as soon as you remember, then go back to your usual time, unless your doctor or pharmacist told you something else. If you miss a shot, call your clinic.</p>' },
      { label: 'Shots instead of pills', html: "<p>Some adults can switch to a shot once a month or every other month, after HIV has been undetectable for at least three months. Ask your doctor if it's right for you.</p>" },
    ],
    places: { heading: 'Clinics that treat HIV', intro: firstCall, match: (p) => p.services.medical_care.hiv_treatment },
    also: [['Just tested positive? Start here', '/just-diagnosed/'], ['Help paying for medicine', '/treatment-care/paying-for-care/'], ['Get a case manager', '/support-resources/case-management/']],
    sources: [cdc.treat],
  },
  {
    slug: 'prep', title: 'PrEP', next: 'Medicine that prevents HIV', ...C.blue, photo: photos.canal,
    lead: "PrEP is medicine that keeps you from getting HIV. It comes as pills or shots, and you don't need a special reason to ask for it.",
    points: ['You need an HIV test before you start.', 'Most health plans and Medicaid cover it.', 'You come back for regular visits and tests.'],
    folds: [
      { label: 'Who PrEP can help', html: "<p>Anyone without HIV who could be exposed through sex or by sharing needles. It's worth asking about if your partner has HIV, you don't always use condoms, you recently had an STD, or you've needed PEP more than once.</p>" },
      { label: 'How soon it works', html: '<p>Daily pills reach full protection in about 7 days for receptive anal sex, and about 21 days for receptive vaginal sex and for sharing needles.</p>' },
      { label: 'Side effects', html: '<p>Some people have an upset stomach, a headache or feel tired. Shots can leave a sore spot. These usually fade. Tell your doctor about anything strong or lasting, and talk to them before you stop.</p>' },
      { label: "What PrEP doesn't cover", html: "<p>PrEP doesn't prevent other STDs or pregnancy. Condoms help with both.</p>" },
      { label: 'If you have no insurance', html: '<p>The companies that make PrEP have programs that can cover it. Ask the clinic to help you apply.</p>' },
    ],
    places: { heading: 'Where to get PrEP', intro: 'Call and say, "I\'d like to start PrEP."', match: (p) => p.services.medical_care.prep_services },
    also: [['Exposed in the last 72 hours? You need PEP', '/treatment-care/pep/'], ['Get an HIV test', '/get-tested/']],
    sources: [cdc.prep],
  },
  {
    slug: 'pep', title: 'PEP', next: 'If you were exposed in the last 72 hours', ...C.red, photo: photos.waterfront,
    lead: 'PEP is medicine that can stop HIV after a possible exposure. It has to start within 72 hours.',
    urgent: '<strong>Go now, and say "I need PEP."</strong> An emergency room, urgent care or doctor can start it. Every hour counts.',
    points: ['Take it every day for 28 days.', "It's for emergencies, like a broken condom, a shared needle or a sexual assault."],
    folds: [
      { label: 'If you have no insurance', html: "<p>Go anyway. The doctor can apply for free medicine from the companies that make it, and they can often rush it.</p>" },
      { label: 'After a sexual assault', html: '<p>You may be able to get some or all of the cost paid back. The hospital can tell you how, and can connect you with someone to talk to.</p>' },
      { label: 'If this happens often', html: '<p>PrEP is medicine you take ahead of time. <a href="/treatment-care/prep/">Read about PrEP</a>.</p>' },
    ],
    also: [['PrEP: protection ahead of time', '/treatment-care/prep/'], ['Get an HIV test', '/get-tested/']],
    sources: [cdc.pep],
  },
  {
    slug: 'paying-for-care', title: 'Help paying for care', next: 'Medicine, insurance and bills', ...C.yellow, photo: photos.somerville,
    lead: "Worried about cost? Don't put off care. New Jersey has programs that pay for HIV medicine, based on income.",
    call: { label: 'Call 1-877-613-4533', href: 'tel:18776134533', note: "That's the state's AIDS Drug Distribution Program, called ADDP." },
    points: ['ADDP covers HIV medicine if your household income is up to 5 times the federal poverty level.', 'You need to have lived in New Jersey for 30 days.', "You need a doctor's letter."],
    folds: [
      { label: 'If you already have insurance', html: "<p>You may still get help once your plan has paid all it will. Call ADDP and ask.</p>" },
      { label: 'Paying for PrEP', html: '<p>Most health plans must cover PrEP, the visits and the lab tests at no charge. Medicaid covers it in most states. With no insurance, ask the clinic about programs from the drug makers.</p>' },
      { label: 'Signing up for insurance', html: '<p>A case manager can help you apply for Medicaid or choose a plan. <a href="/support-resources/case-management/">Get a case manager</a>.</p>' },
    ],
    places: { heading: 'Who can help with insurance', intro: 'Call and say you need help with insurance or bills.', match: (p) => p.services.support_services.insurance_help },
    also: [['Help with rent and bills', '/support-resources/housing/'], ['Get a case manager', '/support-resources/case-management/']],
    sources: [['New Jersey Department of Health: free medications', 'https://www.nj.gov/health/hivstdtb/hiv-aids/medications.shtml'], cdc.prep],
  },
];

export const supportTopics: Topic[] = [
  {
    slug: 'case-management', title: 'A case manager', next: 'One person who helps you sort it all out', ...C.orange, photo: photos.ferry,
    lead: 'A case manager is your person. They help you find a doctor, sign up for insurance and get help with rides, housing and bills.',
    points: ["If you're not sure where to start, start here.", 'You can ask for one at your first clinic visit.'],
    folds: [
      { label: 'What to say when you call', html: '<p>"I have HIV and I\'d like a case manager." That\'s all you need.</p>' },
      { label: 'What it costs', html: '<p>The Visiting Nurse Association offers it at no cost if your income is under 5 times the federal poverty level. Ask the others when you call.</p>' },
    ],
    places: { heading: 'Who offers case managers', intro: firstCall, match: (p) => p.services.support_services.case_management },
    also: [['Help paying for care', '/treatment-care/paying-for-care/'], ['Just tested positive? Start here', '/just-diagnosed/']],
    sources: [vna, hyacinth],
  },
  {
    slug: 'mental-health', title: 'Mental health', next: 'Counseling, groups and someone to talk to now', ...C.purple, photo: photos.colonialPark,
    lead: "HIV can be a lot to carry. Counselors and support groups here know what it's like.",
    call: { label: 'Call or text 988', href: 'tel:988', note: 'If you need someone now, day or night.' },
    points: ['You can see a counselor on your own or join a group.', "You don't need to be in crisis to ask."],
    folds: [
      { label: 'Support groups', html: '<p>Groups meet in person and online. <a href="/events/">See the calendar</a>, or call Hyacinth and ask what\'s coming up.</p>' },
      { label: 'If you would rather text', html: '<p>Text HOME to <a href="sms:741741">741741</a> to reach a crisis counselor.</p>' },
    ],
    places: { heading: 'Counseling near you', intro: 'Ask if they have counselors who work with people with HIV.', match: (p) => p.services.support_services.mental_health || p.services.medical_care.mental_health_medical },
    also: [['Help with drugs or alcohol', '/support-resources/drug-and-alcohol-help/'], ['Get a case manager', '/support-resources/case-management/']],
    sources: [hyacinth],
  },
  {
    slug: 'housing', title: 'Housing and bills', next: 'Rent, utilities or a place to stay', ...C.blue, photo: photos.homes,
    lead: "A steady place to live makes it easier to stay healthy. Ask for help early, before you're behind if you can.",
    call: { label: 'Call 211', href: 'tel:211', note: 'If you need somewhere to stay tonight.' },
    points: ['Some groups can help you find a place.', 'Some have emergency money for people with HIV.'],
    folds: [
      { label: 'What to have ready', html: '<p>Your lease or bill, proof of income if you have it, and any notice you got from your landlord or utility.</p>' },
      { label: 'If you got an eviction notice', html: '<p>Call a lawyer right away. It can be free. <a href="/support-resources/legal-help/">Get legal help</a>.</p>' },
    ],
    places: { heading: 'Who can help with housing', intro: "Call and say what's due and when.", match: (p) => p.services.support_services.housing_assistance },
    also: [['Legal help', '/support-resources/legal-help/'], ['Food', '/support-resources/food/']],
    sources: [hyacinth],
  },
  {
    slug: 'rides', title: 'Rides', next: 'Getting to your appointments', ...C.yellow, photo: photos.georgeStreet,
    lead: "Don't miss a visit because you can't get there. Your clinic or case manager can often set up a ride.",
    points: ['Tell the clinic you need a ride when you book.', 'Call a few days ahead if you can.'],
    folds: [
      { label: 'If you have Medicaid', html: '<p>Modivcare sets up rides to medical visits. Call <a href="tel:18665279834">1-866-527-9834</a>.</p>' },
      { label: 'If you live in Middlesex County', html: '<p>Middlesex County RIDE has shuttles and booked rides. It used to be called MCAT. Call <a href="tel:18002213520">1-800-221-3520</a>.</p>' },
    ],
    places: { heading: 'Who can help with rides', intro: firstCall, match: (p) => p.services.support_services.transportation },
    also: [['Get a case manager', '/support-resources/case-management/'], ['Find a clinic close to you', '/find-services/']],
    sources: [['Middlesex County RIDE', 'https://www.middlesexcountynj.gov/Home/Components/Calendar/Event/3897/472'], hyacinth],
  },
  {
    slug: 'food', title: 'Food', next: 'Meals and groceries', ...C.red, photo: photos.clinton,
    lead: 'You can get a meal today, and help with groceries every month.',
    call: { label: 'Call 211', href: 'tel:211', note: 'They can tell you which food pantry near you is open.' },
    points: ["Elijah's Promise serves free meals in New Brunswick, with no papers to show."],
    folds: [
      { label: "When Elijah's Promise is open", html: '<p>Monday to Saturday, 11 am to 12:30 pm, at 18 Neilson Street in New Brunswick. You get a hot meal and a bag to go. Call <a href="tel:17325459002">(732) 545-9002</a> before you travel far.</p>' },
      { label: 'Help with groceries every month', html: "<p>New Jersey's SNAP program puts grocery money on a card. A case manager can help you apply. <a href=\"/support-resources/case-management/\">Get a case manager</a>.</p>" },
    ],
    places: { heading: 'Who can help with food', intro: firstCall, match: (p) => p.services.support_services.food_nutrition },
    also: [['Housing and bills', '/support-resources/housing/'], ['Get a case manager', '/support-resources/case-management/']],
    sources: [["Elijah's Promise: meals", 'https://elijahspromise.org/promise-programs/community-kitchen-meal-services/'], ['NJ 211: Community Soup Kitchen', 'https://search.nj211.org/search/bf34471f-048b-582d-92bb-61af555d25a2']],
  },
  {
    slug: 'legal-help', title: 'Legal help', next: 'Housing, benefits and your rights', ...C.blue, photo: photos.lawOffice,
    lead: 'Free lawyers can help with housing, benefits, health care and family matters, if your income is low.',
    call: { label: 'Call 1-888-576-5529', href: 'tel:18885765529', note: 'The free state legal hotline, Monday to Friday, 8 am to 5:30 pm, in any language.' },
    points: ["Calls are confidential.", "They handle civil cases, which means anything that isn't a criminal charge."],
    folds: [
      { label: 'When to call a lawyer', html: '<p>Call if you got an eviction notice, lost benefits, were turned away for care or work because of HIV, or want to put your wishes in writing.</p>' },
      { label: 'What to have ready', html: '<p>Any letters or notices, the dates on them, and proof of income. If there is a deadline or a court date, say so first.</p>' },
    ],
    places: { heading: 'Legal offices near you', intro: 'Each office serves certain counties. Call and tell them where you live.', match: (p) => p.services.support_services.legal_services },
    also: [['Housing and bills', '/support-resources/housing/'], ['Get a case manager', '/support-resources/case-management/']],
    sources: [['Legal Services of New Jersey: hotline', 'https://www.lsnj.org/get-legal-help/free-lsnjlaw-hotline']],
  },
  {
    slug: 'drug-and-alcohol-help', title: 'Drug and alcohol help', next: 'Treatment, whenever you want it', ...C.orange, photo: photos.waterfront,
    lead: "Help is here whether you want to stop, cut back or stay safer. You don't have to have it figured out first.",
    call: { label: 'Call 1-844-732-2465', href: 'tel:18447322465', note: 'ReachNJ answers day and night, with or without insurance.' },
    points: ['If someone may be overdosing, call 911 right away.', 'You can call for yourself or for someone you love.'],
    folds: [
      { label: 'What happens when you call', html: '<p>A trained counselor talks with you about what you want and connects you to treatment.</p>' },
      { label: 'If you share needles', html: '<p>PrEP can protect you from HIV. <a href="/treatment-care/prep/">Read about PrEP</a>. If you shared in the last 72 hours, <a href="/treatment-care/pep/">you may need PEP now</a>.</p>' },
    ],
    places: { heading: 'Programs near you', intro: firstCall, match: (p) => p.services.support_services.substance_abuse || /treatment services/i.test(p.name) },
    also: [['Mental health', '/support-resources/mental-health/'], ['PrEP', '/treatment-care/prep/']],
    sources: [['ReachNJ', 'https://nj.gov/humanservices/reachnj/']],
  },
];
