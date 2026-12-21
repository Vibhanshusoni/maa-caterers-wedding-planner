export type LandingFaq = {
  question: string;
  answer: string;
};

export type LocationLanding = {
  slug: string;
  name: string;
  region: string;
  intro: string;
  planningFocus: string;
  eventExamples: string[];
  coordinationNote: string;
  faqs: LandingFaq[];
};

export type ServiceLanding = {
  slug: string;
  path: string;
  name: string;
  shortName: string;
  keyword: string;
  intro: string;
  sections: Array<{ title: string; body: string }>;
  checklist: string[];
  faqs: LandingFaq[];
  image: string;
  imageWidth: number;
  imageHeight: number;
};

export const locationNameHi: Record<string, string> = {
  katni: 'कटनी',
  narsinghpur: 'नरसिंहपुर',
  seoni: 'सिवनी',
  mandla: 'मंडला',
  damoh: 'दमोह',
  sagar: 'सागर',
  rewa: 'रीवा',
  satna: 'सतना',
  bhopal: 'भोपाल',
  indore: 'इंदौर',
  chhindwara: 'छिंदवाड़ा',
  sihora: 'सिहोरा',
  panagar: 'पनागर',
  shahpura: 'शहपुरा',
};

export const serviceNameHi: Record<string, { name: string; shortName: string }> = {
  'wedding-catering-jabalpur': { name: 'जबलपुर में विवाह कैटरिंग', shortName: 'विवाह कैटरिंग' },
  'corporate-event-catering-jabalpur': { name: 'जबलपुर में कॉर्पोरेट इवेंट कैटरिंग', shortName: 'कॉर्पोरेट इवेंट कैटरिंग' },
  'birthday-party-catering-jabalpur': { name: 'जबलपुर में जन्मदिन और पार्टी कैटरिंग', shortName: 'जन्मदिन और पार्टी कैटरिंग' },
  'wedding-planning-jabalpur': { name: 'जबलपुर में वेडिंग प्लानिंग', shortName: 'वेडिंग प्लानिंग' },
  'pure-veg-menu-jabalpur': { name: 'जबलपुर में शुद्ध शाकाहारी मेनू', shortName: 'शुद्ध शाकाहारी मेनू' },
};

export const locationLandings: LocationLanding[] = [
  {
    slug: 'katni',
    name: 'Katni',
    region: 'Katni and nearby event venues',
    intro: 'Planning a wedding, family celebration or vegetarian community event in Katni? Maa Caterers & Wedding Planner can help you turn the first enquiry into a clear catering brief.',
    planningFocus: 'Katni enquiries are easiest to plan when the guest count, venue access and serving style are shared together. This helps the team discuss a suitable menu and event flow before a quotation is prepared.',
    eventExamples: ['wedding and reception meals', 'engagement and haldi functions', 'family gatherings and puja catering'],
    coordinationNote: 'For Katni, confirm the venue route, loading access and setup window before finalising the event plan.',
    faqs: [
      { question: 'Can I enquire about wedding catering in Katni?', answer: 'Yes. Share your date, venue, guest count and menu expectations through the enquiry form. Availability and service logistics are confirmed for each event. [PLACEHOLDER: confirm regular Katni service area, minimum guest count and travel/setup charges.]' },
      { question: 'What information should a Katni catering enquiry include?', answer: 'Include the event type, guest count, venue address, service time and whether you need food service, decoration or planning support.' },
    ],
  },
  {
    slug: 'narsinghpur',
    name: 'Narsinghpur',
    region: 'Narsinghpur district and nearby event venues',
    intro: 'Looking for a vegetarian caterer for a Narsinghpur wedding or family function? Start with a practical event brief so the menu, service team and venue schedule can be discussed together.',
    planningFocus: 'Narsinghpur events may involve homes, community spaces or banquet venues. The planning conversation should therefore cover kitchen access, serving counters, guest movement and the time available for setup.',
    eventExamples: ['marriage and reception catering', 'birthday and anniversary parties', 'religious functions and bhandara service'],
    coordinationNote: 'For Narsinghpur events, ask the venue about water, electricity, cooking permissions and waste collection before the final quote.',
    faqs: [
      { question: 'How do I request catering for Narsinghpur?', answer: 'Use the short enquiry form with your date, Narsinghpur venue, guest count and event type. The team can then confirm availability and the next planning step. [PLACEHOLDER: add confirmed travel radius and delivery policy.]' },
      { question: 'Can the menu be planned for a religious event?', answer: 'Menu preferences can be discussed around the event format and food requirements. [PLACEHOLDER: add confirmed satvik, Jain, fasting or special-menu options offered by the business.]' },
    ],
  },
  {
    slug: 'seoni',
    name: 'Seoni',
    region: 'Seoni and surrounding areas',
    intro: 'For Seoni celebrations, a good catering plan starts with the guest experience: the food style, serving time, venue layout and the people who will coordinate on the day.',
    planningFocus: 'Seoni enquiries should identify whether the event is a single meal or a multi-function celebration. That distinction changes the menu sequence, staffing conversation and setup requirements.',
    eventExamples: ['wedding functions across multiple days', 'school, college or office events', 'home celebrations and naming ceremonies'],
    coordinationNote: 'For Seoni, share whether the venue has a prepared kitchen or whether an outside catering setup will be required.',
    faqs: [
      { question: 'Does Maa Caterers take Seoni event enquiries?', answer: 'You can submit a Seoni event enquiry with the date, venue and guest count. Service availability is checked case by case. [PLACEHOLDER: confirm Seoni coverage, travel charges and lead time.]' },
      { question: 'Can I ask for help with a Seoni wedding plan as well as food?', answer: 'Yes, include planning, decoration or coordination requirements in the enquiry so the scope can be discussed alongside catering.' },
    ],
  },
  {
    slug: 'mandla',
    name: 'Mandla',
    region: 'Mandla and nearby celebration venues',
    intro: 'Mandla families planning a wedding, puja or community gathering can use a single event brief to begin a conversation about pure vegetarian food, service timing and venue coordination.',
    planningFocus: 'The most useful first step for a Mandla event is to record the number of functions, approximate guests and the distance between venue areas when more than one location is involved.',
    eventExamples: ['wedding, reception and engagement meals', 'puja, katha and community meals', 'birthday and family celebration catering'],
    coordinationNote: 'For Mandla, confirm whether all functions share one venue and where the service team can unload and prepare.',
    faqs: [
      { question: 'How can I check catering availability in Mandla?', answer: 'Send the event date, venue, guest count and function type. The team will confirm whether the date and service requirements can be accommodated. [PLACEHOLDER: add confirmed Mandla service radius and minimum order details.]' },
      { question: 'What should be planned for a Mandla community meal?', answer: 'Share the expected serving window, guest flow, seating arrangement and any religious food requirements so the service approach can be discussed.' },
    ],
  },
  {
    slug: 'damoh',
    name: 'Damoh',
    region: 'Damoh and nearby towns',
    intro: 'A Damoh wedding or party needs more than a menu list. Maa Caterers & Wedding Planner helps enquiries begin with the practical details that shape food quantity, service style and event timing.',
    planningFocus: 'For Damoh, note the venue type and whether guests will be served at tables, a buffet counter or a community meal arrangement. This makes the first catering conversation more specific.',
    eventExamples: ['wedding and reception catering', 'corporate and office functions', 'housewarming, birthdays and anniversaries'],
    coordinationNote: 'For Damoh venues, verify parking, cooking permissions and the time available between venue handover and guest arrival.',
    faqs: [
      { question: 'Can I get a Damoh wedding catering quote?', answer: 'Submit your date, venue, guest count and preferred service format to start the discussion. A final quote depends on the confirmed event brief. [PLACEHOLDER: add Damoh travel and delivery terms.]' },
      { question: 'Can Damoh corporate events request a shorter menu?', answer: 'Yes, the enquiry can specify a working lunch, tea service, buffet or another format. The team can then discuss suitable menu scope and timing.' },
    ],
  },
  {
    slug: 'sagar',
    name: 'Sagar',
    region: 'Sagar and nearby event venues',
    intro: 'Planning catering in Sagar? Share the event schedule early so the conversation can cover menu preferences, guest movement and any wedding planning support needed on the day.',
    planningFocus: 'Sagar wedding enquiries benefit from a function-by-function schedule, especially when guests move between ceremony, meal and reception spaces.',
    eventExamples: ['large wedding and reception functions', 'engagement, mehendi and haldi events', 'institutional and corporate gatherings'],
    coordinationNote: 'For Sagar, include the venue address and expected arrival time for the catering team when requesting an event plan.',
    faqs: [
      { question: 'How do I enquire about a Sagar wedding caterer?', answer: 'Use the enquiry form and mention Sagar in the city field. Add the venue, date, guests and functions so availability can be checked accurately. [PLACEHOLDER: confirm Sagar coverage and travel/setup fees.]' },
      { question: 'Can one enquiry cover several Sagar wedding functions?', answer: 'Yes. List each function, date, approximate guest count and venue so the scope can be reviewed together.' },
    ],
  },
  {
    slug: 'rewa',
    name: 'Rewa',
    region: 'Rewa and nearby celebration venues',
    intro: 'Rewa families can begin a catering or wedding planning enquiry with a simple brief: what is being celebrated, where it is happening, how many guests are expected and what must be coordinated.',
    planningFocus: 'For Rewa events, separate confirmed requirements from preferences. This keeps the first menu discussion focused while leaving room for a final tasting or selection conversation.',
    eventExamples: ['weddings and receptions', 'birthdays and anniversaries', 'religious ceremonies and community meals'],
    coordinationNote: 'For Rewa, ask the venue about prep space, serving points and the time allowed for setup before guests arrive.',
    faqs: [
      { question: 'Is Rewa included for Maa Caterers enquiries?', answer: 'Rewa customers can submit an enquiry for a date and venue review. Coverage, travel and setup are confirmed for the individual event. [PLACEHOLDER: add verified Rewa service details.]' },
      { question: 'What makes a Rewa catering brief useful?', answer: 'The most useful details are guest count, meal count, event type, food preferences, venue location and the desired serving time.' },
    ],
  },
  {
    slug: 'satna',
    name: 'Satna',
    region: 'Satna and nearby event venues',
    intro: 'For Satna weddings and celebrations, Maa Caterers & Wedding Planner can discuss food service and event coordination after the venue, date and guest experience have been clearly outlined.',
    planningFocus: 'Satna events often need careful timing between ceremony and meal service. Mention the ceremony schedule, guest arrival window and whether food should be ready before or after the main function.',
    eventExamples: ['wedding, reception and engagement catering', 'office parties and conferences', 'housewarming and festival gatherings'],
    coordinationNote: 'For Satna, confirm the venue handover time and whether outside cooking or catering equipment is permitted.',
    faqs: [
      { question: 'How can I request Satna wedding catering?', answer: 'Send a Satna enquiry with date, venue, guests and function details. The team will review the brief and confirm next steps. [PLACEHOLDER: confirm Satna travel area, lead time and service charges.]' },
      { question: 'Can Satna events include planning support?', answer: 'Mention planning, decoration, lighting, tenting or vendor coordination needs in the form so they can be discussed with the food service.' },
    ],
  },
  {
    slug: 'bhopal',
    name: 'Bhopal',
    region: 'Bhopal and the wider Madhya Pradesh market',
    intro: 'Planning a vegetarian wedding or corporate event in Bhopal? A detailed brief helps the catering conversation cover the venue format, guest expectations, menu style and event-day coordination.',
    planningFocus: 'Bhopal enquiries should identify venue scale, parking and service access early. These details matter when an event involves multiple counters, more than one function or a tight setup schedule.',
    eventExamples: ['weddings and receptions', 'corporate conferences and office parties', 'birthday, anniversary and family events'],
    coordinationNote: 'For Bhopal, include the exact venue locality and event schedule before asking for a travel or setup confirmation.',
    faqs: [
      { question: 'Can I enquire about catering in Bhopal?', answer: 'Yes. Submit the date, venue and guest count for a Bhopal event. Availability and travel requirements are confirmed case by case. [PLACEHOLDER: confirm Bhopal coverage, minimum guests and travel charges.]' },
      { question: 'What should a Bhopal corporate catering enquiry include?', answer: 'Include meal timing, service format, dietary requirements, venue access and whether tea, snacks, lunch or a full event menu is needed.' },
    ],
  },
  {
    slug: 'indore',
    name: 'Indore',
    region: 'Indore and nearby event venues',
    intro: 'For an Indore wedding, party or business function, start with a clear event brief so the menu discussion stays aligned with the venue, guest count and service expectations.',
    planningFocus: 'Indore events can vary from intimate home gatherings to formal venue functions. Mention the expected scale and service format so the initial conversation does not rely on assumptions.',
    eventExamples: ['wedding and reception meals', 'product launches and corporate events', 'birthday parties and family celebrations'],
    coordinationNote: 'For Indore, confirm the venue loading route, parking rules and the time available for setup before booking outside catering.',
    faqs: [
      { question: 'How do I check Indore catering availability?', answer: 'Share the event date, exact venue, guests and service requirements through the enquiry form. The team will confirm feasibility for that brief. [PLACEHOLDER: add verified Indore service radius and travel terms.]' },
      { question: 'Can an Indore party use a pure vegetarian menu?', answer: 'The enquiry can request a pure vegetarian menu and include any Jain, satvik or other requirements. [PLACEHOLDER: confirm the business menu options before publishing specific dishes.]' },
    ],
  },
  {
    slug: 'chhindwara',
    name: 'Chhindwara',
    region: 'Chhindwara and nearby towns',
    intro: 'Chhindwara event planning becomes simpler when the food service, venue setup and guest schedule are considered together from the first enquiry.',
    planningFocus: 'For Chhindwara, include the number of functions and whether the event is at a home, hall, garden or another venue. The service plan changes with each setting.',
    eventExamples: ['wedding and reception functions', 'temple, puja and bhandara meals', 'birthdays and family gatherings'],
    coordinationNote: 'For Chhindwara, confirm the prep area, water and power availability, and the time at which the venue can be accessed.',
    faqs: [
      { question: 'Can I request Chhindwara catering for a wedding?', answer: 'Yes. Submit the date, venue, guests and functions for an availability review. [PLACEHOLDER: confirm Chhindwara travel coverage, setup timing and minimum order.]' },
      { question: 'What details help plan a Chhindwara religious event?', answer: 'Share the ceremony timing, expected guests, food restrictions, serving style and whether the meal is a single sitting or a longer service window.' },
    ],
  },
  {
    slug: 'sihora',
    name: 'Sihora',
    region: 'Sihora and nearby event venues',
    intro: 'Sihora families planning a wedding, housewarming or community meal can begin with a focused catering enquiry covering the date, venue, guests and food preferences.',
    planningFocus: 'Sihora enquiries should make the service boundary clear: food preparation, delivery, live service, decoration or full planning. Listing the required scope prevents gaps in the quote discussion.',
    eventExamples: ['weddings and receptions', 'housewarming and family puja', 'community meals and local celebrations'],
    coordinationNote: 'For Sihora, confirm whether the venue has space for preparation and where service equipment can be placed.',
    faqs: [
      { question: 'How can I ask about catering in Sihora?', answer: 'Use the enquiry form with Sihora as the city and include the venue, date and guest count. Service availability is confirmed after the event details are reviewed. [PLACEHOLDER: add Sihora service and travel information.]' },
      { question: 'Can Sihora enquiries include decoration?', answer: 'Yes. Note decoration, tent, lighting or planning requirements in the message so the requested scope is clear.' },
    ],
  },
  {
    slug: 'panagar',
    name: 'Panagar',
    region: 'Panagar and nearby Jabalpur-area venues',
    intro: 'Planning a Panagar celebration? A short enquiry can bring together the meal plan, venue details and event-day support required for a smoother conversation.',
    planningFocus: 'For Panagar, include whether the venue is close to Jabalpur or in a nearby village, but do not assume travel or delivery availability until it is confirmed with the business.',
    eventExamples: ['wedding and engagement functions', 'birthday and anniversary parties', 'puja, katha and community meals'],
    coordinationNote: 'For Panagar, share the venue route and setup window so travel and service logistics can be checked before booking.',
    faqs: [
      { question: 'Does Maa Caterers serve Panagar?', answer: 'Panagar customers can submit an enquiry for date and venue confirmation. [PLACEHOLDER: confirm regular Panagar coverage, travel charges, minimum guests and lead time.]' },
      { question: 'What should I include for a Panagar event quote?', answer: 'Add the event type, date, guest count, venue location, food preferences and any decoration or planning support required.' },
    ],
  },
  {
    slug: 'shahpura',
    name: 'Shahpura',
    region: 'Shahpura and nearby event venues',
    intro: 'For Shahpura weddings and family functions, a practical brief helps the team understand the menu, serving arrangement and coordination required at the venue.',
    planningFocus: 'Shahpura events should identify the number of meals and whether guests will be served in one sitting, in batches or through a buffet. This is useful for planning service flow.',
    eventExamples: ['weddings, receptions and engagements', 'religious functions and bhandara', 'family parties and community gatherings'],
    coordinationNote: 'For Shahpura, confirm venue access, prep space and the expected guest arrival time before finalising the event schedule.',
    faqs: [
      { question: 'How do I enquire about Shahpura wedding catering?', answer: 'Send the date, venue, guest count and function details through the enquiry form. Availability and logistics are confirmed for the individual event. [PLACEHOLDER: add Shahpura coverage and travel terms.]' },
      { question: 'Can a Shahpura enquiry include several functions?', answer: 'Yes. List each function, date, venue and approximate guest count so the catering and planning scope can be discussed together.' },
    ],
  },
];

export const serviceLandings: ServiceLanding[] = [
  {
    slug: 'wedding-catering-jabalpur',
    path: '/wedding-catering-jabalpur',
    name: 'Wedding Catering in Jabalpur',
    shortName: 'Wedding catering',
    keyword: 'wedding catering in Jabalpur',
    intro: 'Plan the food experience for your Jabalpur wedding with a clear brief covering functions, guest count, venue and the vegetarian menu style you want guests to remember.',
    sections: [
      { title: 'Plan the menu around the wedding schedule', body: 'A wedding may include a welcome service, ceremony meal, reception buffet or several smaller functions. Start by listing each function and the expected guests instead of choosing one menu for every moment.' },
      { title: 'Coordinate food service with the venue', body: 'Share the venue type, serving format, access time and any restrictions on outside cooking or equipment. These details help the catering conversation stay practical and avoid unconfirmed promises.' },
    ],
    checklist: ['Wedding date and each function date', 'Venue address and service window', 'Guest count and meal count', 'Pure vegetarian or special dietary preferences', 'Whether decoration or planning support is required'],
    faqs: [
      { question: 'What does a wedding catering enquiry need?', answer: 'Share the dates, functions, venue, guest count, meal timings and food preferences. Add any decoration or coordination requirements so the complete scope can be reviewed.' },
      { question: 'Can I request a pure vegetarian wedding menu?', answer: 'Yes, include the preference in the enquiry. [PLACEHOLDER: add confirmed signature dishes, tasting options and menu packages before publishing specific menu claims.]' },
    ],
    image: '/images/service-wedding.webp',
    imageWidth: 1280,
    imageHeight: 896,
  },
  {
    slug: 'corporate-event-catering-jabalpur',
    path: '/corporate-event-catering-jabalpur',
    name: 'Corporate Event Catering in Jabalpur',
    shortName: 'Corporate event catering',
    keyword: 'corporate event catering in Jabalpur',
    intro: 'Make a Jabalpur office event, conference or product gathering easier to run with a catering brief built around schedule, guest flow and service format.',
    sections: [
      { title: 'Match food service to the workday', body: 'Corporate events may need tea and snacks, a working lunch, a buffet or several timed breaks. Share the agenda and service window so the menu discussion fits the pace of the event.' },
      { title: 'Keep the venue plan clear', body: 'Mention the office, hotel, conference hall or outdoor venue, along with access rules and setup time. The final service plan should be based on confirmed venue requirements.' },
    ],
    checklist: ['Event agenda and service breaks', 'Expected attendees and meal count', 'Venue access and setup restrictions', 'Dietary preferences and service format', 'Invoice or contact requirements'],
    faqs: [
      { question: 'Can corporate events request a working lunch?', answer: 'Yes, mention the expected break length, guest count and preferred serving format in the enquiry. The menu and logistics can then be discussed.' },
      { question: 'Can the catering be delivered to a Jabalpur office?', answer: 'Delivery or staffed service depends on the venue and event brief. [PLACEHOLDER: confirm delivery radius, minimum order and corporate service timings.]' },
    ],
    image: '/images/service-corporate.webp',
    imageWidth: 1280,
    imageHeight: 896,
  },
  {
    slug: 'birthday-party-catering-jabalpur',
    path: '/birthday-party-catering-jabalpur',
    name: 'Birthday & Party Catering in Jabalpur',
    shortName: 'Birthday and party catering',
    keyword: 'birthday party catering in Jabalpur',
    intro: 'From a home birthday to a larger family celebration, plan Jabalpur party catering around the age group, guest count, venue and the kind of service guests will enjoy.',
    sections: [
      { title: 'Build a party menu guests can use easily', body: 'A party brief should explain whether guests will eat seated, use a buffet or need quick service between activities. That helps narrow the menu format without guessing about the event.' },
      { title: 'Keep celebrations flexible', body: 'Share the venue, event duration, food preferences and any decoration or planning needs. The final scope should follow the actual party rather than a generic package.' },
    ],
    checklist: ['Birthday or party date', 'Age group and approximate guests', 'Home, hall, garden or venue details', 'Preferred food style and serving format', 'Cake, decoration or event coordination needs'],
    faqs: [
      { question: 'How far in advance should I enquire for a Jabalpur party?', answer: 'Send the date as early as possible, especially for weekends or larger functions. [PLACEHOLDER: add the business’s recommended lead time after confirmation.]' },
      { question: 'Can birthday catering include decoration?', answer: 'Add decoration and planning needs to the enquiry so the team can confirm what support is available for the event.' },
    ],
    image: '/images/service-birthday.webp',
    imageWidth: 1280,
    imageHeight: 896,
  },
  {
    slug: 'wedding-planning-jabalpur',
    path: '/wedding-planning-jabalpur',
    name: 'Wedding Planning in Jabalpur',
    shortName: 'Wedding planning',
    keyword: 'wedding planner in Jabalpur',
    intro: 'Use a clear wedding plan to connect food, venue timing and guest experience across the functions that make up your Jabalpur celebration.',
    sections: [
      { title: 'Start with the complete function list', body: 'List the ceremony, engagement, haldi, mehendi, reception or other functions you want to coordinate. The planning conversation becomes more useful when each date and venue is visible.' },
      { title: 'Separate confirmed details from preferences', body: 'Mark the venue, guest count and schedule that are already confirmed, then add the elements you are still deciding. This keeps the planning scope honest and reduces assumptions.' },
    ],
    checklist: ['Function dates and venue list', 'Guest count by function', 'Food, decoration and vendor needs', 'Setup and guest arrival schedule', 'Budget or quotation requirements'],
    faqs: [
      { question: 'What can I include in a wedding planning enquiry?', answer: 'Include the functions, venues, dates, guest counts and support you need with food, decoration, logistics or coordination.' },
      { question: 'Does wedding planning include every vendor?', answer: '[PLACEHOLDER: confirm which planning, decoration, lighting, tenting and vendor coordination services Maa Caterers currently offers.]' },
    ],
    image: '/images/hero-wedding.webp',
    imageWidth: 1408,
    imageHeight: 768,
  },
  {
    slug: 'pure-veg-menu-jabalpur',
    path: '/pure-veg-menu-jabalpur',
    name: 'Pure Vegetarian Menu Samples in Jabalpur',
    shortName: 'Pure vegetarian menu',
    keyword: 'pure vegetarian catering menu in Jabalpur',
    intro: 'Explore a starting point for planning a pure vegetarian menu in Jabalpur, then use your event date, guest count and food preferences to request the current options.',
    sections: [
      { title: 'Use menu categories as a starting point', body: 'A useful menu conversation can cover welcome drinks, snacks or starters, main-course service, breads, rice, desserts and beverages. The final selection should follow the event format and confirmed availability.' },
      { title: 'Ask for the current menu', body: 'Menus change with season, event size and customer preference. Use the enquiry or menu page to request current dishes instead of relying on an unverified online sample.' },
    ],
    checklist: ['Event type and date', 'Expected guests and meal count', 'Jain, satvik or other preferences', 'Buffet, seated or community serving format', 'Dessert, beverage or live-counter requirements'],
    faqs: [
      { question: 'Is Maa Caterers a pure vegetarian caterer?', answer: 'The website presents Maa Caterers as a pure vegetarian catering business. Confirm the menu and any special dietary requirements for your specific event before booking.' },
      { question: 'Can I get a current menu sample?', answer: 'Use the menu page or submit an enquiry with your date, guests and preferences. [PLACEHOLDER: add the approved signature menu items and downloadable menu PDF when the business provides them.]' },
    ],
    image: '/images/service-wedding.webp',
    imageWidth: 1280,
    imageHeight: 896,
  },
];

export const citySlugs = locationLandings.map((city) => city.slug);
export const servicePaths = serviceLandings.map((service) => service.path);