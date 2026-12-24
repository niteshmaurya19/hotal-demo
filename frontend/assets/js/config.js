const SITE_CONFIG = {
  brandName: "The Cedar Courtyard",
  brandShortMark: "CC",
  tagline: "A quiet twelve-room courtyard house in Gomti Nagar, Lucknow.",
  locationEyebrow: "Gomti Nagar, Lucknow",
  heroHeadline: "Slow mornings beneath the neem trees.",
  heroSubtitle:
    "Twelve lime-washed rooms around a terracotta courtyard, 12 minutes from Gomti Nagar station.",
  heroImage: {
    src: "assets/images/hero/hero-courtyard.webp",
    alt: "Morning sunlight falling across the lime-washed arches, teakwood veranda, and terracotta courtyard of The Cedar Courtyard"
  },
  siteUrl: "https://thecedarcourtyard.in",
  ogImage: "assets/icons/og-share.jpg",

  whatsappNumber: "919876543210",
  defaultWhatsappMessage:
    "Hello, I would like to check room availability at The Cedar Courtyard.",
  displayPhone: "+91 98765 43210",
  telHref: "tel:+919876543210",
  email: "stay@thecedarcourtyard.in",

  addressShort: "Gomti Nagar, Lucknow",
  addressFull:
    "14/B, Vipul Khand, Near Ambedkar Park Road, Gomti Nagar, Lucknow, Uttar Pradesh 226010",
  landmark: "Two streets west of Ambedkar Memorial Park, opposite the old banyan lane.",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",

  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=Vipul+Khand+Gomti+Nagar+Lucknow+226010",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Vipul+Khand,+Gomti+Nagar,+Lucknow,+Uttar+Pradesh+226010&output=embed",
  googleReviewsLink:
    "https://www.google.com/maps/search/?api=1&query=Vipul+Khand+Gomti+Nagar+Lucknow+226010",
  geo: {
    latitude: 26.8518,
    longitude: 80.9866
  },

  socialLinks: {
    instagram: "https://instagram.com/thecedarcourtyard",
    facebook: "https://facebook.com/thecedarcourtyard"
  },

  story: {
    eyebrow: "The House",
    heading: "Built for unhurried stays, not rushed check-outs.",
    paragraphs: [
      "What began as a family residence in Vipul Khand now welcomes travellers who prefer thick plaster walls, open verandas, and a street quiet enough to hear morning birds before the city wakes.",
      "Rooms open inward onto the central courtyard or upper stone terrace. Breakfast is cooked fresh each morning in the house kitchen—flaky parathas, seasonal fruit, curd, and ginger tea poured whenever you step out."
    ],
    primaryImage: {
      src: "assets/images/story/story-courtyard.webp",
      alt: "Open teakwood doorway framing the sunlit courtyard veranda, cane armchair, and terracotta tiles"
    },
    secondaryImage: {
      src: "assets/images/story/story-tea-detail.webp",
      alt: "Morning chai poured into ceramic cups beside a stoneware teapot on a weathered teakwood table"
    },
    facts: [
      { label: "Rooms", value: "12 private rooms & suites" },
      { label: "Check-in / Out", value: "2:00 PM / 11:00 AM" },
      { label: "Breakfast", value: "Served 7:30 – 10:30 AM" }
    ]
  },

  rooms: [
    {
      id: "standard-courtyard",
      name: "Standard Courtyard Room",
      size: "240 sq ft",
      guests: "Up to 2 Guests",
      bedType: "Queen Teak Bed",
      priceLabel: "From ₹3,800 / night",
      tariffNote: "Includes morning tea & home-cooked breakfast",
      summary:
        "Ground-floor room facing the shaded neem courtyard, finished with cool stone floors, woven jute rugs, and louvered timber shutters.",
      highlights: ["Garden courtyard view", "Split AC & ceiling fan", "High-speed Wi-Fi", "Morning breakfast"],
      coverImage: "assets/images/rooms/courtyard-room.webp",
      coverAlt: "Standard Courtyard Room with queen teak bed, ivory cotton linen, and shuttered window facing green neem leaves",
      galleryImages: [
        {
          src: "assets/images/rooms/courtyard-room.webp",
          alt: "Standard Courtyard Room with natural cotton bedding and courtyard window"
        },
        {
          src: "assets/images/gallery/gallery-bathroom.webp",
          alt: "Lime-washed bathroom with carved stone basin and warm brass faucet"
        },
        {
          src: "assets/images/story/story-tea-detail.webp",
          alt: "Morning masala chai laid out on a teakwood courtyard table"
        }
      ],
      aspectNote: "4:3 horizontal frame · Ground floor access"
    },
    {
      id: "deluxe-terrace",
      name: "Deluxe Terrace Suite",
      size: "340 sq ft",
      guests: "Up to 3 Guests",
      bedType: "King Canopy Bed",
      priceLabel: "From ₹5,200 / night",
      tariffNote: "Private terrace seating & breakfast included",
      summary:
        "Our sunniest upper-floor room with tall timber glass doors opening onto a private stone terrace lined with terracotta pots and olive foliage.",
      highlights: ["Private terrace", "King bed & cane lounge", "AC & hot water", "Complimentary breakfast"],
      coverImage: "assets/images/rooms/terrace-suite.webp",
      coverAlt: "Deluxe Terrace Suite featuring king teak bed, sheer cream linen drapes, and doors opening to a sunlit private terrace",
      galleryImages: [
        {
          src: "assets/images/rooms/terrace-suite.webp",
          alt: "Deluxe Terrace Suite with king bed and open stone terrace doors"
        },
        {
          src: "assets/images/gallery/gallery-reading-nook.webp",
          alt: "Corner cane armchair beside a sunlit louvered window with book and tea cup"
        },
        {
          src: "assets/images/gallery/gallery-bathroom.webp",
          alt: "Warm plaster bathroom with stone basin and cotton waffle towels"
        }
      ],
      aspectNote: "4:3 horizontal frame · First floor terrace"
    },
    {
      id: "family-garden-homestay",
      name: "Family Garden Homestay",
      size: "480 sq ft",
      guests: "Up to 4 Guests",
      bedType: "King Bed + Daybed",
      priceLabel: "From ₹6,800 / night",
      tariffNote: "Ideal for families or extended quiet stays",
      summary:
        "High-ceilinged corner suite with exposed timber rafters, a king bed paired with a full-length cushioned daybed, and a desk beneath the garden window.",
      highlights: ["Sleeps 4 comfortably", "Writing desk & Wi-Fi", "Quiet garden corner", "Home-cooked breakfast"],
      coverImage: "assets/images/rooms/family-homestay.webp",
      coverAlt: "Family Garden Homestay suite with exposed timber rafters, king bed, olive daybed nook, and garden window",
      galleryImages: [
        {
          src: "assets/images/rooms/family-homestay.webp",
          alt: "Family Garden Homestay suite with king bed and timber daybed nook"
        },
        {
          src: "assets/images/gallery/gallery-breakfast.webp",
          alt: "Home-cooked breakfast with parathas, curd, fruit, and tea on the veranda table"
        },
        {
          src: "assets/images/gallery/gallery-veranda.webp",
          alt: "Shaded terracotta veranda lined with woven rattan chairs"
        }
      ],
      aspectNote: "4:3 horizontal frame · Corner garden wing"
    }
  ],

  houseRules: [
    "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early arrivals can leave luggage at the courtyard desk.",
    "Valid government photo ID (Aadhaar, Passport, or Driving Licence) is required for every adult guest at check-in.",
    "Quiet hours begin at 10:30 PM so all rooms around the courtyard stay restful.",
    "All rooms are non-smoking indoors; smoking is permitted on the open upper terrace.",
    "Direct WhatsApp bookings can be rescheduled once with at least 48 hours notice at no extra charge.",
    "Please mention dietary preferences or early train arrival times when messaging us."
  ],

  amenities: [
    {
      icon: "wifi",
      label: "High-Speed Wi-Fi",
      note: "Reliable fibre coverage in every room and out on the veranda."
    },
    {
      icon: "breakfast",
      label: "Home-Cooked Breakfast",
      note: "Fresh morning parathas, eggs to order, seasonal fruit, curd, and chai."
    },
    {
      icon: "parking",
      label: "Private Parking",
      note: "On-site shaded parking inside the compound wall for four cars."
    },
    {
      icon: "water",
      label: "24-Hour Hot Water",
      note: "Solar and electric geysers across every attached stone bathroom."
    },
    {
      icon: "power",
      label: "Power Backup",
      note: "Silent inverter backup for lights, fans, Wi-Fi, and work outlets."
    },
    {
      icon: "transfer",
      label: "Airport & Station Pickup",
      note: "Pre-arranged cab from Chaudhary Charan Singh Airport or Lucknow stations."
    },
    {
      icon: "laundry",
      label: "Laundry on Request",
      note: "Same-day washing and pressing for guests staying two nights or longer."
    },
    {
      icon: "courtyard",
      label: "Shaded Courtyard & Veranda",
      note: "All-day access to cane seating, filtered drinking water, and quiet reading corners."
    }
  ],

  nearbyPlaces: [
    { place: "Ambedkar Memorial Park", distance: "1.4 km", time: "5 min drive" },
    { place: "Gomti Nagar Railway Station", distance: "4.2 km", time: "12 min drive" },
    { place: "Hazratganj Local Market", distance: "6.5 km", time: "18 min drive" },
    { place: "Bara Imambara & Old City", distance: "9.8 km", time: "26 min drive" },
    { place: "Lucknow Airport (LKO)", distance: "18.5 km", time: "35 min drive" }
  ],

  gallery: [
    {
      src: "assets/images/gallery/gallery-veranda.webp",
      alt: "Long shaded terracotta veranda with woven rattan chairs and afternoon palm shadows",
      caption: "The east veranda in late afternoon shade",
      category: "Exteriors",
      ratioClass: "ratio-16x9",
      spanClass: "span-wide"
    },
    {
      src: "assets/images/gallery/gallery-reading-nook.webp",
      alt: "Vintage cane armchair next to a wooden side table with a book and ceramic tea cup",
      caption: "Quiet reading corner beside the louvered shutters",
      category: "Rooms",
      ratioClass: "ratio-1x1",
      spanClass: "span-sq"
    },
    {
      src: "assets/images/gallery/gallery-bathroom.webp",
      alt: "Calm bathroom with warm lime-wash plaster walls, stone basin, and unlacquered brass faucet",
      caption: "Stone washbasin and lime-wash plaster finish",
      category: "Rooms",
      ratioClass: "ratio-4x5",
      spanClass: "span-tall"
    },
    {
      src: "assets/images/gallery/gallery-lane.webp",
      alt: "Residential tree-lined lane and arched teakwood entrance gate framed by bougainvillea",
      caption: "The garden entrance off Vipul Khand lane",
      category: "Surroundings",
      ratioClass: "ratio-4x5",
      spanClass: "span-tall"
    },
    {
      src: "assets/images/story/story-tea-detail.webp",
      alt: "Handmade stoneware teapot and two ceramic chai cups resting on weathered teak",
      caption: "Ginger tea poured fresh each morning and evening",
      category: "Dining",
      ratioClass: "ratio-4x5",
      spanClass: "span-tall"
    },
    {
      src: "assets/images/gallery/gallery-breakfast.webp",
      alt: "Home-cooked breakfast table with flaky parathas, curd, fruit, and masala chai",
      caption: "Morning breakfast laid out on the veranda table",
      category: "Dining",
      ratioClass: "ratio-4x3",
      spanClass: "span-std"
    },
    {
      src: "assets/images/gallery/gallery-evening-courtyard.webp",
      alt: "Warm brass wall lanterns glowing across the lime-plaster courtyard arches at twilight",
      caption: "Brass lanterns lit along the courtyard after dusk",
      category: "Exteriors",
      ratioClass: "ratio-4x3",
      spanClass: "span-std"
    },
    {
      src: "assets/images/rooms/terrace-suite.webp",
      alt: "Deluxe Terrace Suite bed draped in cream linen facing the open terrace doors",
      caption: "Deluxe Terrace Suite opening onto morning light",
      category: "Rooms",
      ratioClass: "ratio-4x3",
      spanClass: "span-std"
    }
  ],

  reviews: [
    {
      author: "Ananya",
      meta: "Family stay · January 2026",
      rating: 5,
      quote:
        "We booked two nights through WhatsApp before driving in from Kanpur. The lane is remarkably quiet, parking was inside the gate, and morning parathas on the veranda felt like visiting relatives who actually let you rest."
    },
    {
      author: "Rohan",
      meta: "Work trip · November 2025",
      rating: 5,
      quote:
        "Solid Wi-Fi in the room, proper hot water at six in the morning, and no noisy banquet music downstairs. Exactly the sort of calm guesthouse Lucknow needed near Gomti Nagar."
    },
    {
      author: "Meera & Kabir",
      meta: "Weekend stay · December 2025",
      rating: 5,
      quote:
        "Everything looked honestly like the photographs—lime plaster, brass lamps, cotton sheets that breathed. Getting directions and arranging our station cab took one short WhatsApp message."
    }
  ]
};

window.SITE_CONFIG = SITE_CONFIG;
