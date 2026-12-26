export type Destination = {
  id: string; title: string; location: string; image: string; description: string;
  tags: string[]; duration: string; difficulty: string; idealSeason: string[];
  ageGroup: string[]; idealFor: string[]; transport: string[]; stay: string[];
  food: string[]; nearby: string;
};

// Card data from imported destinations page; extra detail fields merged from
// original dashboard legacy export (public fields only, no internal contacts/ops).
export const DESTINATIONS: Destination[] = [
  {
    "id": "855577ff-8eee-49ec-a63c-87339f433d37",
    "title": "A Day at Tawang",
    "location": "Tawang, Arunachal Pradesh",
    "image": "/site-assets/e7a6baffd0f6fba6.webp",
    "description": "Tawang Monastery Buddha Park War memorial Army Light show",
    "tags": [
      "Cultural Immersion",
      "Heritage & History",
      "Food & Culinary",
      "Handloom & Craft",
      "Monastery & Spiritual",
      "Wellness & Slow Travel"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Slow travellers",
      "Senior citizens",
      "Friends group",
      "School & college groups",
      "Birders & naturalists",
      "Adventure seekers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Motorbike"
    ],
    "stay": [
      "Homestay",
      "Budget hotel",
      "Mid-range hotel",
      "Luxury resort"
    ],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available",
      "Continental available"
    ],
    "nearby": ""
  },
  {
    "id": "3ad85b43-e13b-42c1-8b51-30217ebe87c5",
    "title": "Bum La Pass",
    "location": "Tawang, Arunachal Pradesh",
    "image": "/site-assets/817fe3370915ebcb.jpg",
    "description": "A curated cultural immersion in Arunachal Pradesh.",
    "tags": [
      "Cultural Immersion",
      "Heritage & History",
      "Food & Culinary",
      "Handloom & Craft",
      "Monastery & Spiritual",
      "Wellness & Slow Travel",
      "Photography"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "Mature (51-65)",
      "Adults (31-50)",
      "Young adults (18-30)",
      "Teens (13-17)"
    ],
    "idealFor": [
      "Couples",
      "Families",
      "Friends group",
      "Corporate / MICE",
      "School & college groups",
      "Photographers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Motorbike"
    ],
    "stay": [
      "No stay required"
    ],
    "food": [
      "Vegetarian available",
      "Packed meals"
    ],
    "nearby": ""
  },
  {
    "id": "4a5b7165-db18-4ace-b47c-ced1e55de510",
    "title": "Chug Valley experience",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/b7d2712949a045a2.jpg",
    "description": "Lunch in Damu's heritage restaurant.",
    "tags": [
      "Cultural Immersion",
      "Festival",
      "Food & Culinary",
      "Wellness & Slow Travel"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Slow travellers",
      "School & college groups",
      "Senior citizens",
      "Friends group",
      "Corporate / MICE",
      "Families"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [
      "Homestay",
      "Mid-range hotel"
    ],
    "food": [
      "Tribal cuisine",
      "Vegetarian available"
    ],
    "nearby": "Visit to Dirang."
  },
  {
    "id": "ebc657b7-84f2-4da7-b898-86f29033b1ed",
    "title": "Dirang Village experience",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/a79cf4f3e4e51175.webp",
    "description": "A slow experience and a picnic day.",
    "tags": [
      "Sightseeing",
      "Viewpoint",
      "Tribal Village Visit",
      "Cultural Immersion",
      "Wellness & Slow Travel",
      "Photography"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Slow travellers",
      "Senior citizens",
      "Friends group",
      "Families",
      "Couples",
      "Photographers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available",
      "Packed meals"
    ],
    "nearby": "Chug valley.\nMandala top."
  },
  {
    "id": "9370b7af-ac4d-47c4-ba95-15e3815ce970",
    "title": "Eaglenest Sanctuary",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/7f31c749dc25bac5.webp",
    "description": "Home to the indegenous 'Bugun Liochicla' named after the Bugun tribe in Arunachal Pradesh found only in Eaglenest Sanctuary in the whole world.",
    "tags": [
      "Birdwatching",
      "Trekking",
      "Tribal Village Visit",
      "Photography",
      "Wellness & Slow Travel",
      "Forest Lake"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Birders & naturalists",
      "Photographers",
      "Slow travellers",
      "Researchers",
      "School & college groups",
      "Corporate / MICE"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (SUV)",
      "Tempo traveller",
      "Self-drive",
      "On foot"
    ],
    "stay": [],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available",
      "Packed meals"
    ],
    "nearby": ""
  },
  {
    "id": "9b80e7a2-fa27-4279-b0f4-4f59d052930b",
    "title": "Gonkarla Lake",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/38b4d868e9b8acb6.webp",
    "description": "A curated road trip in Arunachal Pradesh.",
    "tags": [
      "Road Trip",
      "Lake & Island",
      "Photography"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Moderate",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "Mature (51-65)",
      "Adults (31-50)",
      "Young adults (18-30)"
    ],
    "idealFor": [
      "Solo travellers",
      "Couples",
      "Families",
      "Friends group",
      "Adventure seekers",
      "Slow travellers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Motorbike"
    ],
    "stay": [
      "No stay required"
    ],
    "food": [
      "Home-cooked local meals",
      "Vegetarian available"
    ],
    "nearby": ""
  },
  {
    "id": "2d24050e-2fd9-44d1-ba78-b83634d0be2c",
    "title": "Jang Village experience",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/5bb8db9697a962b7.webp",
    "description": "Nuranang Waterfall visit (Tallest plunge in Arunachal Pradesh) Visit to Chakzam Bridge.",
    "tags": [
      "Cultural Immersion",
      "Monastery & Spiritual",
      "Photography",
      "Wellness & Slow Travel",
      "Waterfall & Nature Walk",
      "Heritage & History"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Slow travellers",
      "Photographers",
      "School & college groups",
      "Senior citizens",
      "Friends group",
      "Families"
    ],
    "transport": [
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [],
    "food": [
      "Tribal cuisine",
      "Vegetarian available",
      "Packed meals",
      "Home-cooked local meals"
    ],
    "nearby": ""
  },
  {
    "id": "913ae6a7-b713-4c6a-97cf-9297f6d6f375",
    "title": "Jithang Valley Trek",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/8db5ce6206b346a9.jpg",
    "description": "Mago Valley Gonkarla Lake Chuna Valley",
    "tags": [
      "Camping",
      "Trekking"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Moderate",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)",
      "Mature (51-65)"
    ],
    "idealFor": [
      "Friends group",
      "Adventure seekers",
      "Slow travellers",
      "Couples",
      "Solo travellers"
    ],
    "transport": [
      "On foot"
    ],
    "stay": [
      "Tented camp"
    ],
    "food": [
      "Vegan available",
      "Self-arranged",
      "Packed meals",
      "Tribal cuisine"
    ],
    "nearby": "Mago Valley\nGonkarla Lake\nChuna Valley"
  },
  {
    "id": "b8e8e218-b460-4edb-8fb6-2f6cc74de721",
    "title": "Khinzamani - The Holy tree of Dalai Lama",
    "location": "Tawang, Arunachal Pradesh",
    "image": "/site-assets/5521aa15e7657d9f.jpg",
    "description": "No Foreigners allowed",
    "tags": [
      "Cultural Immersion",
      "Monastery & Spiritual",
      "Wellness & Slow Travel"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Friends group",
      "Senior citizens",
      "School & college groups",
      "Slow travellers",
      "Couples",
      "Families"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Motorbike"
    ],
    "stay": [
      "Homestay"
    ],
    "food": [
      "Tribal cuisine",
      "Vegetarian available",
      "Continental available",
      "Home-cooked local meals"
    ],
    "nearby": "Zemithang village"
  },
  {
    "id": "7e8330ac-9683-4159-a036-a58f2ade8a91",
    "title": "Mago Valley",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/16d16dce99865974.jpg",
    "description": "Gonkarla Lake Chuna Valley Jithang valley trek",
    "tags": [
      "Road Trip",
      "Photography",
      "Wellness & Slow Travel",
      "Tribal Village Visit"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Solo travellers",
      "Couples",
      "Families",
      "Friends group",
      "Senior citizens",
      "School & college groups"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Motorbike"
    ],
    "stay": [
      "Homestay"
    ],
    "food": [
      "Tribal cuisine",
      "Home-cooked local meals",
      "Vegetarian available",
      "Packed meals"
    ],
    "nearby": "Gonkarla Lake\nChuna Valley\nJithang valley trek"
  },
  {
    "id": "71452196-5880-4e2a-a849-3f590e88e29f",
    "title": "Mandala Top",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/15778614262df1cc.webp",
    "description": "Beautiful roads and views of the hills and valleys.",
    "tags": [
      "Road Trip",
      "Sightseeing and Viewpoints"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "Seniors (65+)",
      "Mature (51-65)",
      "Adults (31-50)",
      "Young adults (18-30)",
      "Teens (13-17)"
    ],
    "idealFor": [
      "Slow travellers",
      "Adventure seekers",
      "Photographers",
      "Corporate / MICE",
      "Families",
      "Couples"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [],
    "food": [
      "Packed meals",
      "Self-arranged"
    ],
    "nearby": ""
  },
  {
    "id": "0f8a4e6d-24ca-4e1f-8540-088aaa9e1bbb",
    "title": "Pakke Tiger Reserve",
    "location": "Seijosa, Arunachal Pradesh",
    "image": "/site-assets/1bb7d82a2dda97c1.jpg",
    "description": "Do not promise guaranteed animal sightings.",
    "tags": [
      "Wildlife & Safari",
      "Birdwatching",
      "Tribal Village Visit",
      "Photography"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Birders & naturalists",
      "Slow travellers",
      "Researchers",
      "Photographers",
      "School & college groups",
      "Senior citizens"
    ],
    "transport": [
      "Shared sumo / jeep"
    ],
    "stay": [
      "Eco lodge",
      "Forest rest house",
      "Homestay",
      "Guesthouse"
    ],
    "food": [
      "Tribal cuisine",
      "Home-cooked local meals",
      "Vegetarian available",
      "Packed meals"
    ],
    "nearby": "Blyth Kingfisher trail available outside the sanctuary.\nVisit to a historical site also available as an extra activity.\nLocal cultural performances and local wine can be arranged at an additional cost.\nNameri National park can be clubbed together if not in the same day.\nRiver Dolphin Boat Safari can be added in Tezpur."
  },
  {
    "id": "d36ef093-345f-4f56-bf71-3294ebd03cfe",
    "title": "Sangti Valley",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/35da12d96567db46.jpg",
    "description": "Can be added as a slow day in the valley.",
    "tags": [
      "Cultural Immersion",
      "Tribal Village Visit",
      "Festival",
      "Camping",
      "Wellness & Slow Travel",
      "Forest walk"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "Seniors (65+)",
      "Mature (51-65)",
      "Adults (31-50)",
      "Young adults (18-30)",
      "Teens (13-17)"
    ],
    "idealFor": [
      "Slow travellers",
      "Photographers",
      "Friends group",
      "Senior citizens",
      "School & college groups",
      "Families"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "On foot",
      "Self-drive"
    ],
    "stay": [
      "Homestay",
      "Budget hotel",
      "Mid-range hotel",
      "Monastery stay",
      "Camping (own gear)",
      "Eco lodge"
    ],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available"
    ],
    "nearby": ""
  },
  {
    "id": "22b9a5d9-0c45-4045-ab78-b3434e038bc8",
    "title": "Shergaon",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/b602da29982a64dc.webp",
    "description": "Nearest town in Arunachal from Guwahati.",
    "tags": [
      "Wellness & Slow Travel",
      "Monastery & Spiritual",
      "Photography"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Slow travellers",
      "School & college groups",
      "Corporate / MICE",
      "Senior citizens",
      "Friends group",
      "Families"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [
      "Mid-range hotel",
      "Homestay",
      "Budget hotel",
      "Eco lodge",
      "Tented camp"
    ],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available"
    ],
    "nearby": "Eaglenest Sanctuary visit."
  },
  {
    "id": "c520911f-50e4-4c6a-aeaa-2371797ed788",
    "title": "Thembang Village",
    "location": "West Kameng, Arunachal Pradesh",
    "image": "/site-assets/9e97c4cea1666add.jpg",
    "description": "Fortified historical village made up of stones entirely.",
    "tags": [
      "Cultural Immersion",
      "Heritage & History",
      "Wellness & Slow Travel",
      "Photography",
      "Monastery & Spiritual",
      "Birdwatching"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Slow travellers",
      "Families",
      "Friends group",
      "Senior citizens",
      "Couples",
      "Solo travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)"
    ],
    "stay": [
      "Homestay"
    ],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available"
    ],
    "nearby": "Dirang experiences.\nTenga valley / Eaglnest Sanctuary."
  },
  {
    "id": "e9568021-7233-4f58-9a4f-589c128908a6",
    "title": "Zemithang Village",
    "location": "Tawang, Arunachal Pradesh",
    "image": "/site-assets/8b029fa6a95cc6eb.webp",
    "description": "Gorsam Stupa",
    "tags": [
      "Cultural Immersion",
      "Cycling",
      "Heritage & History",
      "Waterfall & Nature Walk",
      "Monastery & Spiritual",
      "Wellness & Slow Travel",
      "Birdwatching"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Motorbike"
    ],
    "stay": [
      "Homestay"
    ],
    "food": [
      "Tribal cuisine",
      "Vegetarian available",
      "Continental available"
    ],
    "nearby": "Khinzamani - Holy tree of Dalai Lama/ Indo-China border."
  },
  {
    "id": "ad5e1ae7-69e5-4059-bd1d-a80e164fc42f",
    "title": "Cultural Arts of Majuli",
    "location": "Majuli, Assam",
    "image": "/site-assets/29893fb7ce39ed9b.webp",
    "description": "Cultural arts",
    "tags": [
      "Cultural"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [
      "Homestays"
    ],
    "food": [
      "Home-cooked local meals",
      "Assamese thali",
      "Vegetarian available"
    ],
    "nearby": "Riverside village expereince."
  },
  {
    "id": "c51710f4-2534-4626-bbef-637fc8fa3c7e",
    "title": "Hoolock Gibbon Sanctuary",
    "location": "Jorhat, Assam",
    "image": "/site-assets/fb695b6f32cc73b1.webp",
    "description": "It is an early morning experience.",
    "tags": [
      "Wildlife & Safari",
      "Birdwatching",
      "Photography"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Birders & naturalists",
      "Photographers",
      "School & college groups",
      "Friends group",
      "Solo travellers",
      "Couples"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Self-drive",
      "On foot"
    ],
    "stay": [
      "Mid-range hotel",
      "Budget hotel"
    ],
    "food": [
      "Packed meals",
      "Self-arranged"
    ],
    "nearby": "Jorhat tea garden experience can be done.\nMolai forest hike.\nMajuli Island starting point to Nimati ghat.\nSivasagar archaeological sites."
  },
  {
    "id": "bc53472c-9948-420c-b5fd-175caf6d22a1",
    "title": "Kamakhya Temple Run",
    "location": "Guwahati, Assam",
    "image": "/site-assets/e5d0e72787986145.webp",
    "description": "VIP darshan is booked online exactly 7 days before the darshan in the official Kamakhya temple website.",
    "tags": [
      "Cultural Immersion"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "All year"
    ],
    "ageGroup": [
      "Adults (31-50)",
      "Mature (51-65)",
      "Seniors (65+)"
    ],
    "idealFor": [
      "Families",
      "Senior citizens",
      "Slow travellers",
      "Researchers",
      "Couples",
      "Friends group"
    ],
    "transport": [
      "On foot"
    ],
    "stay": [
      "No stay required"
    ],
    "food": [],
    "nearby": "Peacock Island (Umananda Island)\nPobitora Wildife Sanctuary"
  },
  {
    "id": "187958bd-c68f-47fe-aa5c-34912aa59f5d",
    "title": "Karbi cultural expereince",
    "location": "Golaghat, Assam",
    "image": "/site-assets/b45343ae1ec56320.webp",
    "description": "It is an immersive Karbi village expereince.",
    "tags": [
      "Cultural Immersion",
      "Tribal Village Visit",
      "Food & Culinary",
      "Handloom & Craft",
      "Wellness & Slow Travel",
      "Photography"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "All year"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Slow travellers",
      "Families",
      "Senior citizens",
      "Couples",
      "Friends group",
      "Solo travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Self-drive",
      "On foot"
    ],
    "stay": [
      "Mid-range hotel",
      "Luxury resort",
      "Eco lodge",
      "Budget hotel"
    ],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available"
    ],
    "nearby": "Kaziranga Jeep Safari\nOrchid Park"
  },
  {
    "id": "f9121de3-7569-4b39-a80e-648ce6f52135",
    "title": "Kaziranga Jeep Safari",
    "location": "Golaghat, Assam",
    "image": "/site-assets/2e6aa42538c52148.jpg",
    "description": "Morning time: 7.30 am Afternoon time: 1.30 pm Safari can last upto 3-4 hours depending on the guest's interest.",
    "tags": [
      "Wildlife & Safari",
      "Birdwatching",
      "Photography"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Couples",
      "Families",
      "Friends group",
      "Senior citizens",
      "Corporate / MICE",
      "School & college groups"
    ],
    "transport": [
      "Shared sumo / jeep"
    ],
    "stay": [
      "Luxury resort",
      "Mid-range hotel",
      "Guesthouse",
      "Eco lodge"
    ],
    "food": [
      "Assamese thali",
      "Vegetarian available",
      "Continental available",
      "Packed meals",
      "Tribal cuisine"
    ],
    "nearby": "Orchid Park\nKarbi Anglong Village\nBoat Safari"
  },
  {
    "id": "cd3c9336-98cc-4ae8-ad7f-56c409b7ea54",
    "title": "Leisure Rafting in Nameri National Park",
    "location": "Sonitpur, Assam",
    "image": "/site-assets/cd4d0fe66e69d1c5.webp",
    "description": "Leisure rafting: No rapids, easy for all.",
    "tags": [
      "River Rafting",
      "Birdwatching"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Self-drive",
      "Motorbike"
    ],
    "stay": [
      "Eco lodge",
      "Homestay",
      "Tented camp"
    ],
    "food": [
      "Tribal cuisine",
      "Assamese thali",
      "Vegetarian available",
      "Continental available",
      "Packed meals"
    ],
    "nearby": "Nameri Forest walk"
  },
  {
    "id": "b7cc595c-9edf-478a-a564-1548571d27ec",
    "title": "Nameri Forest Walk",
    "location": "Nameri, Assam",
    "image": "/site-assets/3a3ccf5bd72e8b81.jpg",
    "description": "It is a 6 km hike and not a trek.",
    "tags": [
      "Wildlife & Safari",
      "Birdwatching",
      "Trekking"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Birders & naturalists",
      "Photographers",
      "Slow travellers",
      "School & college groups",
      "Friends group",
      "Senior citizens"
    ],
    "transport": [
      "On foot"
    ],
    "stay": [
      "Eco lodge",
      "Tented camp",
      "Mid-range hotel"
    ],
    "food": [
      "Assamese thali",
      "Vegetarian available",
      "Continental available"
    ],
    "nearby": "Leisure river rafting in Jia-Bhoroli river.\nVillage walk near Nameri National Park."
  },
  {
    "id": "9f25670f-1a48-470b-8c45-b4ee657aa894",
    "title": "Pobitora Wildlife Sanctuary",
    "location": "Guwahati, Assam",
    "image": "/site-assets/0314e50248704f60.webp",
    "description": "Pobitora Safari timings in morning and afternoon according to the official website.",
    "tags": [
      "Wildlife & Safari",
      "Photography"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Birders & naturalists",
      "Photographers",
      "School & college groups",
      "Senior citizens",
      "Friends group",
      "Families"
    ],
    "transport": [
      "Shared sumo / jeep"
    ],
    "stay": [
      "Mid-range hotel",
      "Budget hotel",
      "Guesthouse"
    ],
    "food": [
      "Assamese thali",
      "Vegetarian available",
      "Continental available"
    ],
    "nearby": "Mayong village."
  },
  {
    "id": "f2c39d7c-7c5d-4c15-800c-ee6f48466c56",
    "title": "River Dolphin Boat Safari",
    "location": "Sonitpur, Assam",
    "image": "/site-assets/6c5e5fc0391cb538.webp",
    "description": "Leisurely experience on the Brahmaputra river.",
    "tags": [
      "Wildlife & Safari",
      "Birdwatching",
      "Leisure expereince"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "Autumn (Oct-Nov)",
      "Winter (Dec-Feb)",
      "Spring (Mar-Apr)"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "Senior citizens",
      "Families",
      "Friends group",
      "Corporate / MICE",
      "School & college groups",
      "Photographers"
    ],
    "transport": [
      "Ferry / boat"
    ],
    "stay": [
      "No stay required",
      "Forest rest house"
    ],
    "food": [
      "Packed meals",
      "Home-cooked local meals"
    ],
    "nearby": "Cultural performance / Bihu dance can be added on the riverbank.\nTezpur Cutural tour.\nNameri National Park\nKaziranga National Park"
  },
  {
    "id": "66f4e8e3-f349-4602-82aa-47fa0e8cbe4c",
    "title": "Safari at Manas National Park",
    "location": "Chirang, Assam",
    "image": "/site-assets/ed49a44a5825291f.webp",
    "description": "Additional experience of Golden langur sighting",
    "tags": [
      "Wildlife",
      "Safari"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)",
      "Mature (51-65)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [],
    "food": [
      "Home-cooked local meals",
      "Vegetarian available",
      "Assamese thali",
      "Tribal cuisine"
    ],
    "nearby": "Additional experience of Golden langur sighting"
  },
  {
    "id": "71c47d16-02bc-45a7-bf40-cbf7d8ccb33f",
    "title": "Sivasagar: History of Ahom kingdom & Archeological sites",
    "location": "Sivasagar, Assam",
    "image": "/site-assets/1ca677c411110ad8.webp",
    "description": "Charaideo Moidams",
    "tags": [
      "Archaeological and History"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "All year"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)",
      "Mature (51-65)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Tempo traveller",
      "Self-drive",
      "On foot"
    ],
    "stay": [
      "Hotels"
    ],
    "food": [
      "Assamese thali",
      "Continental available"
    ],
    "nearby": "Charaideo Moidams"
  },
  {
    "id": "8eca34cc-40b9-4f2e-9fdd-2d919dd38aa9",
    "title": "Teas of Assam",
    "location": "Assam",
    "image": "/site-assets/6611bfea46e7e415.webp",
    "description": "Lunch can be arranged in a nearby resort.",
    "tags": [
      "Cultural"
    ],
    "duration": "Under 2 hours",
    "difficulty": "Easy",
    "idealSeason": [
      "Ask us"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "Self-drive"
    ],
    "stay": [],
    "food": [],
    "nearby": "Lunch can be arranged in a nearby resort."
  },
  {
    "id": "68ea59c4-a039-452b-9c1a-04660a509fcf",
    "title": "Village visit in Majuli Island",
    "location": "Majuli, Assam",
    "image": "/site-assets/178d309f684a9df5.jpg",
    "description": "Satra visit, Samuguri Satra, Jorhat",
    "tags": [
      "Cultural"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Ferry / boat",
      "On foot",
      "Tempo traveller",
      "Private cab (SUV)",
      "Private cab (sedan)"
    ],
    "stay": [],
    "food": [
      "Home-cooked local meals",
      "Assamese thali",
      "Vegetarian available"
    ],
    "nearby": "Satra visit, Samuguri Satra, Jorhat"
  },
  {
    "id": "87cac0d8-48da-4283-be0b-c38370f5dadb",
    "title": "Arwah Caves",
    "location": "East Khasi Hills, Meghalaya",
    "image": "/site-assets/7255138024db0ffb.webp",
    "description": "Sohra waterfall and picnic",
    "tags": [
      "Caving experience"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "Teens (13-17)",
      "Young adults (18-30)",
      "Adults (31-50)",
      "Mature (51-65)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "On foot"
    ],
    "stay": [],
    "food": [],
    "nearby": "Sohra waterfall and picnic"
  },
  {
    "id": "645f6228-5a1c-4d5b-9b26-881aa693fe50",
    "title": "Boating in the crystal clear waters of Dawki",
    "location": "West Jaintia Hills, Meghalaya",
    "image": "/site-assets/c78deb8c7739e1c8.webp",
    "description": "Shnongpdeng river activities, Jowai waterfalls, Indo-Bangadesh border.",
    "tags": [
      "Boating"
    ],
    "duration": "Under 2 hours",
    "difficulty": "Easy",
    "idealSeason": [
      "November to February"
    ],
    "ageGroup": [
      "Teens (13-17)",
      "Young adults (18-30)",
      "Adults (31-50)",
      "Mature (51-65)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [
      "Riverside camp"
    ],
    "food": [
      "Tribal cuisine",
      "Vegetarian available",
      "Continental available",
      "Home-cooked local meals"
    ],
    "nearby": "Shnongpdeng river activities, Jowai waterfalls, Indo-Bangadesh border."
  },
  {
    "id": "511ebb19-4326-4e40-a07f-c62fbfa4be07",
    "title": "Khasi Local Music",
    "location": "East Khasi Hills, Meghalaya",
    "image": "/site-assets/c42d90cbf535c83a.webp",
    "description": "A curated experience in Meghalaya.",
    "tags": [
      "Cave rafting"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "October to April"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available"
    ],
    "nearby": ""
  },
  {
    "id": "91500205-3222-45f7-9b28-77038976855c",
    "title": "Krem Chympe",
    "location": "East Jaintia Hills, Meghalaya",
    "image": "/site-assets/448b814dd85e66d1.webp",
    "description": "A curated cave rafting in Meghalaya.",
    "tags": [
      "Cave rafting"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Moderate to Challenging",
    "idealSeason": [
      "November to March"
    ],
    "ageGroup": [
      "Adults (31-50)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (SUV)"
    ],
    "stay": [
      "Homestays"
    ],
    "food": [],
    "nearby": ""
  },
  {
    "id": "cdc95ed9-284b-4d01-9db8-e5ab378e0dbf",
    "title": "Mawlyngbna water escape",
    "location": "East Khasi Hills, Meghalaya",
    "image": "/site-assets/075b11a41712512d.jpg",
    "description": "A curated water adventure in Meghalaya.",
    "tags": [
      "Water Adventure"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "All year"
    ],
    "ageGroup": [
      "Teens (13-17)",
      "Young adults (18-30)",
      "Adults (31-50)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [
      "Homestays"
    ],
    "food": [],
    "nearby": ""
  },
  {
    "id": "6e3a2d7e-9e61-48d3-8415-9edbdee7e29a",
    "title": "Mawphlang Sacred Grove",
    "location": "East Khasi Hills, Meghalaya",
    "image": "/site-assets/d5d2eaac85235906.jpg",
    "description": "Leisurely expereince.",
    "tags": [
      "Forest walk"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "On foot",
      "Self-drive",
      "Private cab (sedan)"
    ],
    "stay": [
      "Hotels"
    ],
    "food": [
      "Home-cooked local meals",
      "Tribal cuisine",
      "Vegetarian available"
    ],
    "nearby": "Local homemade Khasi lunch picnic available. Lunch should be minimum of four people."
  },
  {
    "id": "8644566b-74da-4e83-aa56-d8d2c7adfe5b",
    "title": "Nongriat Living root bridge trek",
    "location": "East Khasi Hills, Meghalaya",
    "image": "/site-assets/e0f0e86935279d80.jpg",
    "description": "Full day trek/ Half day trek",
    "tags": [
      "Nature trek"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Moderate to Challenging",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Private cab (SUV)",
      "Tempo traveller",
      "On foot"
    ],
    "stay": [],
    "food": [
      "Home-cooked local meals",
      "Packed meals",
      "Vegetarian available",
      "Tribal cuisine"
    ],
    "nearby": ""
  },
  {
    "id": "87e4cb53-4f2f-41e1-b8d5-e0d55c2a8c83",
    "title": "Offbeat Waterfalls and Picnic in Sohra",
    "location": "East Khasi Hills, Meghalaya",
    "image": "/site-assets/6ec28af4ddced0ab.webp",
    "description": "Nohkalikai falls, Arwah caves",
    "tags": [
      "Forest hike"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy to Moderate",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (SUV)",
      "Private cab (sedan)",
      "Tempo traveller",
      "On foot"
    ],
    "stay": [],
    "food": [],
    "nearby": "Nohkalikai falls, Arwah caves"
  },
  {
    "id": "222d6e98-f964-4957-93c1-89650bb825c4",
    "title": "Rangthylliang Living root bridge",
    "location": "East Khasi Hills, Meghalaya",
    "image": "/site-assets/0f81bd500f26474d.webp",
    "description": "A curated forest hike in Meghalaya.",
    "tags": [
      "Forest hike"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Moderate",
    "idealSeason": [
      "September to April"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)",
      "Mature (51-65)",
      "Teens (13-17)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "On foot",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [
      "Hotels and Homestays"
    ],
    "food": [
      "Home-cooked local meals",
      "Vegetarian available",
      "Tribal cuisine",
      "Packed meals"
    ],
    "nearby": ""
  },
  {
    "id": "7aefd397-47bd-4511-8a1f-f846de54c227",
    "title": "A day in Kohima",
    "location": "Kohima, Nagaland",
    "image": "/site-assets/fa2a8065de2a2c11.webp",
    "description": "A curated cultural in Nagaland.",
    "tags": [
      "Cultural"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "All ages"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Private cab (sedan)",
      "Tempo traveller",
      "Private cab (SUV)"
    ],
    "stay": [
      "Hotels"
    ],
    "food": [
      "Tribal cuisine",
      "Vegetarian available",
      "Continental available"
    ],
    "nearby": ""
  },
  {
    "id": "14cdbbf9-068e-4d4f-9adc-b817a6d3db5f",
    "title": "Dzukhou valley trek",
    "location": "Kohima, Nagaland",
    "image": "/site-assets/96b0e3ff45679f50.webp",
    "description": "A curated nature trek in Nagaland.",
    "tags": [
      "Nature trek"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Moderate to Challenging",
    "idealSeason": [
      "All year"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [
      "Campsite"
    ],
    "food": [
      "Packed meals",
      "Tribal cuisine",
      "Home-cooked local meals",
      "Vegetarian available"
    ],
    "nearby": ""
  },
  {
    "id": "19d6d2f1-9521-4d6c-8cf6-52ca38b72733",
    "title": "Kapamodzu Peak",
    "location": "Phek, Nagaland",
    "image": "/site-assets/46d82ebf2ece08ab.webp",
    "description": "A curated hike in Nagaland.",
    "tags": [
      "Hike"
    ],
    "duration": "Full day (5-8 hours)",
    "difficulty": "Moderate to Challenging",
    "idealSeason": [
      "October to March"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "On foot",
      "Private cab (SUV)",
      "Tempo traveller"
    ],
    "stay": [],
    "food": [
      "Home-cooked local meals",
      "Packed meals",
      "Tribal cuisine"
    ],
    "nearby": ""
  },
  {
    "id": "446bdced-d635-473a-9111-0006dbadb9b8",
    "title": "Wild flavours of Nagaland",
    "location": "Kohima, Nagaland",
    "image": "/site-assets/d4ffe383fbdafaab.webp",
    "description": "Check availability before pitching.",
    "tags": [
      "Food exprerience"
    ],
    "duration": "Half day (2-4 hours)",
    "difficulty": "Easy",
    "idealSeason": [
      "All year"
    ],
    "ageGroup": [
      "Young adults (18-30)",
      "Adults (31-50)",
      "Mature (51-65)",
      "Seniors (65+)"
    ],
    "idealFor": [
      "All travellers"
    ],
    "transport": [
      "Shared sumo / jeep",
      "Private cab (sedan)",
      "Tempo traveller",
      "Private cab (SUV)"
    ],
    "stay": [
      "Homestays"
    ],
    "food": [
      "Tribal cuisine"
    ],
    "nearby": "Kohima War Cemetery visit"
  }
];
