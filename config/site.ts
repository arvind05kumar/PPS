export const SITE_URL = "https://prasadstudios.in";

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  thumbnailUrl: string;
  aspectRatio?: "tall" | "portrait" | "landscape" | "square" | "wide";
  location?: string;
  caption: string;
}

export interface GalleryPageCategory {
  id: string;
  label: string;
}

export interface SiteConfig {
  studioName: string;
  brandName: string;
  owner: string;
  tagline: string;
  locationName: string;
  address: {
    line1: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  contact: {
    primaryPhone: string;
    primaryPhoneFormatted: string;
    secondaryPhone: string;
    secondaryPhoneFormatted: string;
    whatsappNumber: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  timings: {
    days: string;
    openHour: number; // 24-hr format (e.g. 9 for 9:00 AM)
    openMinute: number;
    closeHour: number; // 24-hr format (e.g. 21 for 9:00 PM)
    closeMinute: number;
    displayString: string;
    sundayHours: string;
  };
  hero: {
    headlines: {
      en: string;
    }[];
    subtitles: {
      en: string;
    };
    videoUrl: string; // royalty free wedding video loop
    videoPoster: string;
  };
  stats: {
    value: number;
    suffix: string;
    labelEn: string;
  }[];
  services: {
    id: string;
    titleEn: string;
    shortDescEn: string;
    longDescEn: string;
    image: string;
    tag: string;
    features: string[];
    link?: string;
  }[];
  portfolioCategories: {
    id: string;
    labelEn: string;
  }[];
  galleryItems: GalleryItem[];
  galleryPage: {
    title: string;
    subtitle: string;
    categories: GalleryPageCategory[];
    heroShowcase: GalleryItem[];
    items: GalleryItem[];
  };
  ownerProfile: {
    name: string;
    role: string;
    experience: string;
    portraitUrl: string;
    quote: string;
    bio: string;
    specialties: string[];
  };
  aboutPhilosophy: {
    mottoEyebrow: string;
    mottoHeadline: string;
    mottoSubline: string;
    closingHeadline: string;
  };
  weddingFilms: {
    id: string;
    title: string;
    couple: string;
    duration: string;
    thumbnail: string;
    youtubeId: string;
    category: string;
  }[];
  weddingStoryStages: {
    stage: string;
    title: string;
    description: string;
    image: string;
    quote: string;
  }[];
  beforeAfter: {
    beforeImage: string;
    afterImage: string;
    title: string;
    subtitle: string;
    rawLabel: string;
    editedLabel: string;
  };
  packages: {
    id: string;
    name: string;
    tagline: string;
    startingPrice: string;
    showStartingPrice: boolean; // toggle starting from vs contact for quote
    isPopular: boolean;
    features: string[];
    deliverables: string[];
  }[];
  processSteps: {
    step: string;
    titleEn: string;
    descEn: string;
    icon: string;
  }[];
  testimonials: {
    id: string;
    coupleName: string;
    weddingType: string;
    location: string;
    quote: string;
    rating: number;
    image: string;
    weddingDate: string;
  }[];
  instagramPosts: {
    id: string;
    imageUrl: string;
    likes: string;
    caption: string;
    link: string;
  }[];
  studioServicesCategories: {
    id: string;
    titleEn: string;
    iconName: string;
    summaryEn: string;
    items: {
      nameEn: string;
      descEn: string;
      startingPrice?: string;
      popular?: boolean;
    }[];
  }[];
  onlineCafeServices: {
    name: string;
    category: "print" | "forms" | "photo" | "utility";
    estimatedTime: string;
    startingRate: string;
  }[];
  rateCard: {
    category: string;
    items: {
      service: string;
      rate: string;
      unit: string;
    }[];
  }[];
  faqs: {
    questionEn: string;
    answerEn: string;
    category: string;
  }[];
  bookedDates: string[]; // YYYY-MM-DD
}

export const siteConfig: SiteConfig = {
  studioName: "Prasad Photo & Video Studio",
  brandName: "Bhaskendra Photography",
  owner: "Bhaskendra Prasad",
  tagline: "All Types of Photo Work",
  locationName: "Badi Khanjarpur",
  address: {
    line1: "Near Durga Mandir Chowk, Main Market Road",
    landmark: "Opposite Sharda Sadan",
    area: "Badi Khanjarpur",
    city: "Bhagalpur",
    state: "Bihar",
    pincode: "812001",
    googleMapsUrl: "https://maps.google.com/?q=Prasad+Photo+%26+Video+Studio+Badi+Khanjarpur",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14442.278385958045!2d86.9934!3d25.2445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE0JzQwLjIiTiA4NsKwNTknMzYuMiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },
  contact: {
    primaryPhone: "+917717732061",
    primaryPhoneFormatted: "+91 77177 32061",
    secondaryPhone: "+919430926577",
    secondaryPhoneFormatted: "+91 94309 26577",
    whatsappNumber: "917717732061",
    email: "bhaskarphotography4321@gmail.com",
    instagramHandle: "@_prasad.studio",
    instagramUrl: "https://www.instagram.com/_prasad.studio?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
  },
  timings: {
    days: "Monday – Sunday",
    openHour: 9,
    openMinute: 0,
    closeHour: 21,
    closeMinute: 30,
    displayString: "9:00 AM – 9:30 PM (All 7 Days)",
    sundayHours: "9:00 AM – 9:00 PM",
  },
  hero: {
    headlines: [
      {
        en: "Every Pheras. Every Smile. Every Memory.",
      },
      {
        en: "Aapki Shaadi, Hamari Kahani",
      },
      {
        en: "All Types of Photo Work, Made Cinematic",
      },
    ],
    subtitles: {
      en: "Bhagalpur & Bihar's trusted wedding photographer — weaving sacred vows, candid wedding moments, pre-wedding stories, and 4K wedding cinematography with deep warmth.",
    },
    // High quality royalty-free video sample (Pixabay / Pexels reliable direct mp4)
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-indian-bride-dressed-in-traditional-wedding-attire-43369-large.mp4",
    videoPoster: "/images/hero-wedding.webp",
  },
  stats: [
    { value: 500, suffix: "+", labelEn: "Weddings" },
    { value: 16, suffix: "+", labelEn: "Years of Experience" },
    { value: 1000, suffix: "+", labelEn: "Happy Families" },
    { value: 50, suffix: "K+", labelEn: "Photos & Prints" },
  ],
  services: [
    {
      id: "wedding-photography",
      titleEn: "Wedding Photography",
      shortDescEn: "Traditional and candid wedding photography to capture every special moment.",
      longDescEn:
        "We capture the heart and soul of your big day. From subtle glances and spontaneous laughter to majestic ritual traditions, our lenses ensure no precious emotion slips away.",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
      tag: "WEDDINGS",
      features: ["Traditional & Candid Coverage", "Dual Master Photographers", "Custom Story Album", "High-Res Master Gallery"],
    },
    {
      id: "cinematic-video",
      titleEn: "Cinematic Video",
      shortDescEn: "Breathtaking 4K wedding films, emotional highlights, and cinematic teasers.",
      longDescEn:
        "Experience your wedding like a Bollywood feature film. Drone aerials, professional gimbals, rich color grading, and licensed emotional scores bring every ritual alive forever.",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      tag: "4K UHD & Drone",
      features: ["Teaser (60-sec Reels)", "Cinematic Highlight (5-7 min)", "Full Feature Film (45-90 min)", "Licensed Audio Grading"],
    },
    {
      id: "pre-wedding",
      titleEn: "Pre-Wedding Shoots",
      shortDescEn: "Beautiful couple photoshoots at your favourite locations.",
      longDescEn:
        "Celebrate your love story before the wedding rush. We scout dreamy heritage locations, lush gardens, and riverbanks to capture your chemistry in natural, effortless magic.",
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
      tag: "PRE-WEDDING",
      features: ["Scenic Locations & Styling Advice", "Concept & Storyboard Shoots", "Save the Date Video Teaser", "Poster & Canvas Print"],
    },
    {
      id: "matrimonial-photography",
      titleEn: "Matrimonial Photography",
      shortDescEn: "Graceful, authentic portraits designed specifically for marriage biodata and profiles.",
      longDescEn:
        "First impressions matter deeply in matrimonial alliances. We provide gentle posing direction, natural studio lighting, and refined retouching that reveals genuine grace and personality.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
      tag: "Biodata & Profiles",
      features: ["Natural & Studio Lighting", "Traditional & Formal Looks", "Gentle Expressive Posing", "Same-Day High-Res Delivery"],
    },
    {
      id: "videography",
      titleEn: "Traditional Videography",
      shortDescEn: "Complete end-to-end ritual coverage capturing every guest, blessing, and ceremony.",
      longDescEn:
        "Uncut, comprehensive coverage of all rituals—Haldi, Tilak, Mandap, Jaymala, Pheras, and Reception. Perfect for reliving every minute with parents and grandparents for decades.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      tag: "Full Ritual Archive",
      features: ["Multi-Camera Ritual Setup", "High Clarity Microphones", "Full Length USB / Hard Drive", "Family Interviews & Blessings"],
    },
    {
      id: "event-coverage",
      titleEn: "Event Photography",
      shortDescEn: "Photography and videography for birthdays, anniversaries and family functions.",
      longDescEn:
        "From intimate family gatherings to grand community celebrations, our team provides seamless photography and live video feeds with vibrant clarity and punctual delivery.",
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      tag: "EVENTS",
      features: ["Live LED Wall Feeds", "Instant Social Media Clips", "Group Photo Stage Management", "Dedicated Event Director"],
    },
  ],
  portfolioCategories: [
    { id: "all", labelEn: "All Highlights" },
    { id: "wedding", labelEn: "Weddings" },
    { id: "events", labelEn: "Events" },
  ],
  galleryItems: [
    {
      id: "img-1",
      title: "Royal Bride in Vermilion Splendor",
      category: "wedding",
      imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "portrait",
      location: "Raj Darbar Palace, Bhagalpur",
      caption: "Intricate gold jewelry, heirloom red lehenga, and the serene glow before the Jaymala.",
    },
    {
      id: "img-2",
      title: "The Regal Mandap Portraits",
      category: "wedding",
      imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "portrait",
      location: "Grand Heritage Lawns",
      caption: "A quiet moment of devotion and regal poise amidst the holy mantras.",
    },
    {
      id: "img-3",
      title: "Turmeric Blessings & Laughter",
      category: "haldi-mehndi",
      imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "landscape",
      location: "Courtyard Ceremony",
      caption: "Pure unscripted joy as cousins shower fresh marigold petals and golden turmeric paste.",
    },
    {
      id: "img-4",
      title: "Sunset Serenade Pre-Wedding",
      category: "pre-wedding",
      imageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "landscape",
      location: "Ganga Ghats, Bihar",
      caption: "Golden hour reflection on the holy river as two hearts step toward forever.",
    },
    {
      id: "img-5",
      title: "Graceful Biodata Portrait",
      category: "matrimonial",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "portrait",
      location: "Prasad Studio, Badi Khanjarpur",
      caption: "Clean, flattering studio portrait highlighting natural grace, poise, and warmth.",
    },
    {
      id: "img-6",
      title: "Intricate Henna Narratives",
      category: "haldi-mehndi",
      imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "square",
      location: "Bride's Residence",
      caption: "Dark henna lines detailing the groom's hidden initials alongside paisley peacocks.",
    },
    {
      id: "img-7",
      title: "Baraat Rhythm & Fireworks",
      category: "candid",
      imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "landscape",
      location: "Baraat Procession",
      caption: "Dhol beats booming through the night, high energy dancing, and illuminated smiles.",
    },
    {
      id: "img-8",
      title: "The Seven Sacred Vows",
      category: "wedding",
      imageUrl: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "portrait",
      location: "Vedic Mandap",
      caption: "Hand in hand around the Agni Kund, exchanging promises of lifelong companionship.",
    },
    {
      id: "img-9",
      title: "Stealing Glances During Kanyadaan",
      category: "candid",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "portrait",
      location: "Main Stage",
      caption: "An honest, unposed reaction caught at 85mm that speaks volumes of devotion.",
    },
    {
      id: "img-10",
      title: "Silver Jubilee Celebration Gala",
      category: "events",
      imageUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "landscape",
      location: "City Banquet Hall",
      caption: "Grand anniversary event with ambient warm chandeliers and generational family portraits.",
    },
    {
      id: "img-11",
      title: "Groom's Executive Matrimonial Look",
      category: "matrimonial",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "portrait",
      location: "Studio Portrait Stage",
      caption: "Confident, dignified posture tailored for formal marriage biodata and matrimony portals.",
    },
    {
      id: "img-12",
      title: "Tears, Hugs & The Vidaai",
      category: "wedding",
      imageUrl: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",
      thumbnailUrl: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=600&q=75",
      aspectRatio: "landscape",
      location: "Departure Gateway",
      caption: "The bittersweet threshold: parents' warm embrace, gentle tears, and endless blessings.",
    },
  ],
  weddingFilms: [
    {
      id: "film-1",
      title: "Rohan & Ananya — An Eternal Symphony",
      couple: "Rohan & Ananya",
      duration: "4:32",
      thumbnail: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      youtubeId: "dQw4w9WgXcQ", // standard placeholder embed, easily replaced
      category: "Teaser Film",
    },
    {
      id: "film-2",
      title: "Vikram & Shreya — Where Ganga Meets Devotion",
      couple: "Vikram & Shreya",
      duration: "7:18",
      thumbnail: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
      youtubeId: "LXb3EKWsInQ",
      category: "Cinematic Highlight",
    },
    {
      id: "film-3",
      title: "Aman & Pooja — The Royal Baraat Odyssey",
      couple: "Aman & Pooja",
      duration: "5:45",
      thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      youtubeId: "fJ9rUzIMcZQ",
      category: "Full Story Film",
    },
  ],
  weddingStoryStages: [
    {
      stage: "Chapter 01",
      title: "The Sacred Getting Ready",
      description:
        "The gentle clinking of bangles, the fragrance of fresh jasmine gajra, and quiet anticipation before the spotlight.",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
      quote: "Every bride holds a universe of grace in her eyes.",
    },
    {
      stage: "Chapter 02",
      title: "The Golden Haldi Ritual",
      description:
        "Yellow marigold showers, mischievous cousins, and grandmother's blessings rubbed into fragrant golden turmeric.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
      quote: "Laughter is the brightest color of an Indian wedding.",
    },
    {
      stage: "Chapter 03",
      title: "The Grand Baraat & Swagat",
      description:
        "Roaring brass bands, triumphant horse arrival, and the breathtaking moment their eyes meet across the stage.",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      quote: "When two families merge into one thunderous celebration.",
    },
    {
      stage: "Chapter 04",
      title: "The Sacred Pheras",
      description:
        "Circling the holy Agni Kund under starlit canopies, bound by ancient Sanskrit hymns and lifelong vows.",
      image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
      quote: "Seven steps. Seven lifetimes of shared dreams.",
    },
    {
      stage: "Chapter 05",
      title: "The Emotional Vidaai",
      description:
        "Tearful embraces with parents, showers of rice, and a gentle step into a brand new chapter of love.",
      image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",
      quote: "Love doesn't say goodbye; it multiplies into two homes.",
    },
  ],
  beforeAfter: {
    beforeImage:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=60&sat=-40&con=0", // desaturated / flat raw look
    afterImage:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=90", // rich gold tones
    title: "The Art of Master Color Retouching",
    subtitle: "From camera sensor RAW to high-fashion heirloom artwork. Drag the slider to witness our bespoke color grade.",
    rawLabel: "Direct Sensor RAW (Unprocessed)",
    editedLabel: "Signature Royal Grade (Final)",
  },
  packages: [
    {
      id: "silver",
      name: "Silver Heritage",
      tagline: "Essential wedding ritual coverage for intimate ceremonies.",
      startingPrice: "₹35,000",
      showStartingPrice: true,
      isPopular: false,
      features: [
        "1 Senior Traditional Photographer",
        "1 Full HD Videographer",
        "Coverage of Main Wedding Day (10 Hours)",
        "250+ Edited Master High-Res Photos",
        "Traditional Full-Length Video (USB Drive)",
        "Complimentary 20-Page Hardbound Photo Book",
      ],
      deliverables: ["Delivered in 21 Days", "High-Speed Cloud Gallery", "1 Hardbound Album"],
    },
    {
      id: "gold",
      name: "Gold Royal Suite",
      tagline: "Our most requested package for complete multi-day celebration.",
      startingPrice: "₹75,000",
      showStartingPrice: true,
      isPopular: true,
      features: [
        "1 Master Candid Photographer + 1 Traditional Photographer",
        "1 Cinematic Film Cinematographer + 1 Traditional Videographer",
        "2 Days Coverage (Haldi, Mehndi, Sangeet & Main Wedding)",
        "Cinematic Wedding Teaser (60s Reel) + Highlight Film (5-7 mins)",
        "Drone Aerial Coverage for Baraat & Jaymala",
        "1 Premium Velvet Acrylic Photobook (40 Sheets / 80 Pages)",
        "Complimentary Pre-Wedding Shoot with 20 Edits",
      ],
      deliverables: ["Delivered in 15 Days", "Custom Wooden USB Box", "Master Photo Cloud Backup"],
    },
    {
      id: "platinum",
      name: "Platinum Maharaja",
      tagline: "Ultra-luxury cinematic saga with bespoke team of master artists.",
      startingPrice: "₹1,35,000",
      showStartingPrice: true,
      isPopular: false,
      features: [
        "Lead Director Bhaskendra Prasad on-site personally",
        "Full 5-Member Crew: 2 Candid, 1 Traditional, 2 Cinematic Cinematographers",
        "3 Full Days Coverage (All Pre-Wedding Ceremonies + Reception)",
        "Bespoke 4K Cinema Feature Film (45-60 min) with licensed music",
        "Drone 4K 60fps cinematic coverage with dual operators",
        "2 Grand Royal Canvas Wall Frames (24x36 inch)",
        "2 Grand Acrylic Albums for Bride & Groom families",
        "Live Multi-Cam LED Wall streaming setup included",
      ],
      deliverables: ["Priority 10-Day Rush Delivery", "Handcrafted Leather Box", "Raw Footage Hard Drive"],
    },
  ],
  processSteps: [
    {
      step: "01",
      titleEn: "Initial Inquiry & Date Check",
      descEn: "Drop a WhatsApp message or submit your wedding date to verify slot availability.",
      icon: "CalendarCheck",
    },
    {
      step: "02",
      titleEn: "Studio Meeting & Vision Alignment",
      descEn: "Visit our Badi Khanjarpur studio for chai, browse real printed albums, and align on your vision.",
      icon: "Users",
    },
    {
      step: "03",
      titleEn: "Booking & Lock Your Date",
      descEn: "Lock your dates with transparent terms and an official booking receipt.",
      icon: "ShieldCheck",
    },
    {
      step: "04",
      titleEn: "The Grand Shoot",
      descEn: "Our discreet, professional crew arrives equipped with 4K cameras, gimbals, and dual backups.",
      icon: "Camera",
    },
    {
      step: "05",
      titleEn: "Precision Editing & Color Grading",
      descEn: "Each photograph and cinema scene is carefully retouched, skin-toned, and soundtrack-synced.",
      icon: "Sparkles",
    },
    {
      step: "06",
      titleEn: "Heirloom Delivery",
      descEn: "Receive your online high-res gallery, custom crystal USB, and luxurious velvet photobooks.",
      icon: "PackageCheck",
    },
  ],
  testimonials: [
    {
      id: "t-1",
      coupleName: "Aditya & Swati Sinha",
      weddingType: "Grand Bihari Wedding",
      location: "Bhagalpur",
      quote:
        "Bhaskendra ji and his team treated us like family. Watching our wedding teaser made our parents cry happy tears. The colors, the candid smiles, and the video quality exceeded all our expectations!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80",
      weddingDate: "December 2024",
    },
    {
      id: "t-2",
      coupleName: "Praveen & Riya Sharma",
      weddingType: "Pre-Wedding & Wedding Saga",
      location: "Badi Khanjarpur / Patna",
      quote:
        "From the sunset pre-wedding shoot by the river to the chaotic joyful Baraat, every single emotion was captured. The luxury acrylic album is stunning. Truly the best studio in town!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=400&q=80",
      weddingDate: "February 2025",
    },
    {
      id: "t-3",
      coupleName: "Dr. Manish & Dr. Neha",
      weddingType: "Traditional Mandap Wedding",
      location: "Bhagalpur",
      quote:
        "Their patience during the long night pheras and Vedic rituals was commendable. The matrimonial photos we took here earlier were also so tasteful. Highly recommended!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=400&q=80",
      weddingDate: "November 2024",
    },
  ],
  instagramPosts: [
    {
      id: "ig-1",
      imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80",
      likes: "1,240",
      caption: "The queen on her sacred throne. Royal bridal moments at #BhaskendraPhotography ✨",
      link: "https://www.instagram.com/_prasad.studio?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    },
    {
      id: "ig-2",
      imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
      likes: "890",
      caption: "Turmeric glow and heartfelt giggles! The Haldi vibe is unmatched 💛",
      link: "https://www.instagram.com/_prasad.studio?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    },
    {
      id: "ig-3",
      imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      likes: "2,150",
      caption: "A bond forged in sacred fire. Sneak peek from yesterday's royal wedding 💍",
      link: "https://www.instagram.com/_prasad.studio?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    },
    {
      id: "ig-4",
      imageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80",
      likes: "1,670",
      caption: "Golden hour whispers along the riverbanks. Pre-wedding perfection 🌅",
      link: "https://www.instagram.com/_prasad.studio?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    },
  ],
  studioServicesCategories: [
    {
      id: "cat-photography",
      titleEn: "Wedding, Pre-Wedding & Matrimonial Photography",
      iconName: "Camera",
      summaryEn: "Artistic portraiture, candid wedding rituals, and formal matrimony portfolios.",
      items: [
        {
          nameEn: "Matrimonial Portfolio Shoot",
          descEn: "Professional studio session with guidance on posture and expression for marriage biodata.",
          startingPrice: "₹499",
          popular: true,
        },
        {
          nameEn: "Candid Wedding Photography",
          descEn: "Artistic unposed storytelling with high-end prime lenses.",
          startingPrice: "₹18,000 / day",
          popular: true,
        },
        {
          nameEn: "Pre-Wedding Cinematic Shoot",
          descEn: "Outdoor romantic couple session with drone clips & photo edits.",
          startingPrice: "₹12,000",
        },
        {
          nameEn: "Traditional Stage & Mandap Photos",
          descEn: "Comprehensive coverage of all family relatives and formal rituals.",
          startingPrice: "₹8,000 / event",
        },
      ],
    },
    {
      id: "cat-videography",
      titleEn: "Videography & Cinematic Video",
      iconName: "Video",
      summaryEn: "High-definition 4K video recording, drone shots, teasers, and full ritual archives.",
      items: [
        {
          nameEn: "4K Cinematic Wedding Film",
          descEn: "Gimbal stabilized footage, custom color grading, and licensed soundtrack.",
          startingPrice: "₹25,000",
          popular: true,
        },
        {
          nameEn: "Drone 4K Aerial Coverage",
          descEn: "Licensed pilot capturing grand venue architecture, baraat, and fireworks.",
          startingPrice: "₹6,000 / session",
          popular: true,
        },
        {
          nameEn: "Traditional Full Video (HD/4K)",
          descEn: "Complete unedited and edited archival video delivered on USB.",
          startingPrice: "₹9,000 / day",
        },
        {
          nameEn: "60-Second Instagram Teasers",
          descEn: "Quick vertical & horizontal teasers delivered within 48 hours.",
          startingPrice: "₹3,500",
        },
      ],
    },
    {
      id: "cat-events",
      titleEn: "Event Management & Event Coverage",
      iconName: "Calendar",
      summaryEn: "Complete photo and video solutions for birthdays, anniversaries, and corporate events.",
      items: [
        {
          nameEn: "Birthday & Anniversary Coverage",
          descEn: "Cake cutting, candid guests, family groups, and quick photo delivery.",
          startingPrice: "₹4,500",
          popular: true,
        },
        {
          nameEn: "Upanayana (Janeu) & Mundan Coverage",
          descEn: "Dedicated traditional photo and video for auspicious family sacraments.",
          startingPrice: "₹6,500",
        },
        {
          nameEn: "Live LED Wall Screening Setup",
          descEn: "Live camera mix broadcasted directly to venue LED screens.",
          startingPrice: "₹8,000",
        },
      ],
    },
    {
      id: "cat-frames",
      titleEn: "Photo Framing Shop",
      iconName: "Frame",
      summaryEn: "Custom wall frames, Italian moulding, acrylic blocks, collage frames, and canvas wraps.",
      items: [
        {
          nameEn: "Royal Italian Wooden Frames",
          descEn: "Rich textured gold, teak, and antique gold frames for portraits.",
          startingPrice: "₹450 onwards",
          popular: true,
        },
        {
          nameEn: "High-Gloss Acrylic Wall Frames",
          descEn: "Ultra-modern borderless frameless acrylic with floating mounts.",
          startingPrice: "₹1,200 onwards",
          popular: true,
        },
        {
          nameEn: "Artist Canvas Gallery Wraps",
          descEn: "Archival cotton canvas stretched over seasoned pine wood frames.",
          startingPrice: "₹950 onwards",
        },
        {
          nameEn: "Custom Family Collage Frames",
          descEn: "Multi-photo layout designs with personalized names and wedding dates.",
          startingPrice: "₹750 onwards",
        },
      ],
    },
    {
      id: "cat-printing",
      titleEn: "Photo Printing, Albums & Lamination",
      iconName: "Printer",
      summaryEn: "Lab quality archival photo prints, velvet finish photobooks, and thermal lamination.",
      items: [
        {
          nameEn: "Velvet Matte Wedding Albums",
          descEn: "Waterproof, tearproof featherweight sheets in padded velvet box.",
          startingPrice: "₹4,500 onwards",
          popular: true,
        },
        {
          nameEn: "High Gloss Lab Photo Prints",
          descEn: "Fuji/Kodak archival photo paper in 4x6, 5x7, 8x12, 12x18 and custom sizes.",
          startingPrice: "₹15 / print",
        },
        {
          nameEn: "Gloss / Matte Thermal Lamination",
          descEn: "Protective hot roller lamination for photos and official documents.",
          startingPrice: "₹20 onwards",
        },
      ],
    },
    {
      id: "cat-cafe",
      titleEn: "Online Cafe & Digital Utility Services",
      iconName: "Monitor",
      summaryEn: "Instant printouts, Xerox, online exam forms, passport photos, and digital services.",
      items: [
        {
          nameEn: "Instant Passport & Visa Photos (8 / 16 / 32 Pcs)",
          descEn: "White/blue background as per government & embassy specifications.",
          startingPrice: "₹50 (8 pcs)",
          popular: true,
        },
        {
          nameEn: "Color & B/W High-Speed Laser Xerox / Printout",
          descEn: "Single & double side heavy GSM paper prints from WhatsApp/email/pen drive.",
          startingPrice: "₹2 / page",
          popular: true,
        },
        {
          nameEn: "Online Government Form Filling & Applications",
          descEn: "BPSC, SSC, Railway, Banking, Scholarship, Admission, and Job applications.",
          startingPrice: "₹50 / form",
          popular: true,
        },
        {
          nameEn: "Document Scanning, PDF Conversion & Lamination",
          descEn: "High-resolution 600 DPI scanning of certificates, land records, and marksheets.",
          startingPrice: "₹10 / doc",
        },
      ],
    },
  ],
  onlineCafeServices: [
    { name: "Instant Passport Photos (8 Pcs)", category: "photo", estimatedTime: "5 mins", startingRate: "₹50" },
    { name: "Passport Photos (16 Pcs Pack)", category: "photo", estimatedTime: "8 mins", startingRate: "₹80" },
    { name: "High-Speed B/W Xerox (A4)", category: "print", estimatedTime: "Instant", startingRate: "₹2 / pg" },
    { name: "High-Res Color Printout (A4)", category: "print", estimatedTime: "Instant", startingRate: "₹10 / pg" },
    { name: "Online Job & Exam Application", category: "forms", estimatedTime: "15-20 mins", startingRate: "₹50-100" },
    { name: "College & School Admission Form", category: "forms", estimatedTime: "15 mins", startingRate: "₹60" },
    { name: "High-Resolution Document Scan (PDF)", category: "utility", estimatedTime: "2 mins", startingRate: "₹10 / doc" },
    { name: "A4 Hot Roller Thermal Lamination", category: "utility", estimatedTime: "3 mins", startingRate: "₹20" },
    { name: "PVC Aadhaar / ID Card Printing", category: "utility", estimatedTime: "10 mins", startingRate: "₹60" },
    { name: "Electricity & Utility Bill Payment", category: "forms", estimatedTime: "Instant", startingRate: "₹10 charge" },
    { name: "Resume & Biodata Creation & Print", category: "forms", estimatedTime: "20 mins", startingRate: "₹100" },
    { name: "PAN Card Application & Correction", category: "forms", estimatedTime: "15 mins", startingRate: "₹150" },
  ],
  rateCard: [
    {
      category: "Studio Portrait & Matrimonial",
      items: [
        { service: "Matrimonial Studio Shoot (2 Looks + 3 Edits)", rate: "₹499", unit: "per session" },
        { service: "Passport Photo Set (8 Photos + Digital Copy)", rate: "₹50", unit: "per set" },
        { service: "Visa Photo Specification (USA/UK/Schengen 4 Pcs)", rate: "₹100", unit: "per set" },
        { service: "Family Studio Portrait (8x12 Print Included)", rate: "₹650", unit: "per shoot" },
      ],
    },
    {
      category: "Frames & Canvas Printing",
      items: [
        { service: "Classic Glass Frame (8x12 Inch)", rate: "₹350", unit: "per piece" },
        { service: "Royal Italian Carved Frame (12x18 Inch)", rate: "₹750", unit: "per piece" },
        { service: "Borderless High-Gloss Acrylic Frame (16x24 Inch)", rate: "₹1,800", unit: "per piece" },
        { service: "Gallery Canvas Wrap (20x30 Inch)", rate: "₹2,200", unit: "per piece" },
        { service: "9-Photo Collage Frame (12x18 Inch)", rate: "₹850", unit: "per piece" },
      ],
    },
    {
      category: "Photobooks & Lab Prints",
      items: [
        { service: "Royal Velvet Photobook (30 Sheets / 60 Pages)", rate: "₹4,500", unit: "per album" },
        { service: "Acrylic Glass Cover Luxury Album (80 Pages)", rate: "₹7,500", unit: "per album" },
        { service: "Lab Gloss Photo Print (4x6 Inch)", rate: "₹10", unit: "per print" },
        { service: "Lab Gloss Photo Print (8x12 Inch)", rate: "₹60", unit: "per print" },
        { service: "Lab Gloss Photo Print (12x18 Inch)", rate: "₹150", unit: "per print" },
      ],
    },
    {
      category: "Online Cafe & Document Services",
      items: [
        { service: "Laser B/W Photocopy / Print", rate: "₹2", unit: "per side" },
        { service: "Full Color Inkjet / Laser Print (A4)", rate: "₹10", unit: "per page" },
        { service: "Thermal Hot Lamination (A4)", rate: "₹20", unit: "per sheet" },
        { service: "PVC Card Smart ID Print", rate: "₹60", unit: "per card" },
        { service: "Online Exam / Job Form Submission", rate: "₹50 - ₹100", unit: "per form" },
      ],
    },
  ],
  faqs: [
    {
      questionEn: "How early should we book a wedding photographer in Bhagalpur with Prasad Studio?",
      answerEn:
        "During peak Bihar wedding seasons (November to February and April to July), auspicious Muhurat dates fill up quickly. We recommend booking 2 to 4 months in advance to reserve Bhaskendra Prasad and our lead photography & 4K cinematography crew in Bhagalpur.",
      category: "Booking",
    },
    {
      questionEn: "Do you offer candid wedding photography and 4K wedding cinematography in Bhagalpur?",
      answerEn:
        "Yes! We provide both candid wedding photography and 4K UHD wedding cinematography in Bhagalpur — complete with gimbal-stabilized teasers (60-sec reels), 5–7 minute cinematic highlights, drone aerials, and full traditional ritual coverage.",
      category: "Cinematography",
    },
    {
      questionEn: "Can we book engagement photography and pre-wedding shoots in Bhagalpur or outside Bihar?",
      answerEn:
        "Yes, we cover engagement & ring ceremonies across Bhagalpur as well as scenic pre-wedding shoots at Mandar Hill, Vikramshila, Sabour, Ganga ghats, and destination locations across Bihar and India, including styling guidance and save-the-date teasers.",
      category: "Pre-Wedding",
    },
    {
      questionEn: "Do you travel outside Badi Khanjarpur and Bhagalpur for weddings in Bihar?",
      answerEn:
        "Yes! While our studio is based in Badi Khanjarpur, Bhagalpur, our team regularly covers destination weddings across Bihar and nearby states including Banka, Munger, Kahalgaon, Naugachhia, Purnia, Patna, and Jharkhand.",
      category: "Bihar Travel",
    },
    {
      questionEn: "How long does it take to deliver wedding photos and 4K wedding films?",
      answerEn:
        "We deliver 20–30 edited sneak peek wedding photos within 48–72 hours. The complete high-resolution candid & traditional gallery plus your cinematic wedding teaser are delivered in 14 to 21 days, and luxury velvet albums in 3 to 4 weeks.",
      category: "Delivery",
    },
    {
      questionEn: "What is Matrimonial Photography and how do studio portrait sessions work?",
      answerEn:
        "Matrimonial photography is a dedicated portrait session at our Badi Khanjarpur studio designed for marriage biodatas and profiles. Bring one traditional outfit and one formal outfit; we guide natural lighting and posture for same-day high-resolution delivery.",
      category: "Matrimonial",
    },
  ],
  bookedDates: [
    "2026-11-20",
    "2026-11-21",
    "2026-11-25",
    "2026-11-28",
    "2026-12-04",
    "2026-12-08",
    "2026-12-11",
    "2026-12-14",
    "2026-12-15",
    "2027-01-18",
    "2027-01-22",
    "2027-02-05",
    "2027-02-14",
    "2027-02-18",
  ],
  galleryPage: {
    title: "Our Gallery",
    subtitle:
      "Experience the perfect blend of creativity, emotion, and professionalism, capturing every celebration with timeless elegance and unmatched attention to detail.",
    categories: [
      { id: "all", label: "All" },
      { id: "wedding", label: "Wedding" },
      { id: "birthdays", label: "Birthdays" },
      { id: "anniversaries", label: "Anniversaries" },
      { id: "events", label: "Events" },
      { id: "college-concerts", label: "College Concerts" },
    ],
    heroShowcase: [
      {
        id: "hero-1",
        title: "Crimson Bridal Grace",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=75",
        location: "Bhagalpur Palace",
        caption: "Bridal portraiture draped in vermilion silk and timeless gold craftsmanship.",
      },
      {
        id: "hero-2",
        title: "Sacred Veil Ritual",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1788952138972-77f923c29a4c?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1788952138972-77f923c29a4c?auto=format&fit=crop&w=600&q=75",
        location: "Royal Mandap",
        caption: "Tender stillness as the groom adjusts the ceremonial bridal veil.",
      },
      {
        id: "hero-3",
        title: "Mandap Reverie",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=75",
        location: "Grand Heritage Lawns",
        caption: "Quiet devotion framed under warm golden chandelier light.",
      },
      {
        id: "hero-4",
        title: "Riverside Forever",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?auto=format&fit=crop&w=600&q=75",
        location: "Ganga Banks",
        caption: "Sunlit elegance by the water celebrating years of companionship.",
      },
      {
        id: "hero-5",
        title: "Royal Attire Portrait",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1599462616558-2b75fd26a283?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1599462616558-2b75fd26a283?auto=format&fit=crop&w=600&q=75",
        location: "Badi Khanjarpur",
        caption: "Poise, heritage textiles, and regal editorial lighting.",
      },
      {
        id: "hero-6",
        title: "Sparklers & Midnight Cheer",
        category: "birthdays",
        imageUrl: "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?auto=format&fit=crop&w=600&q=75",
        location: "Family Courtyard",
        caption: "Candid laughter surrounded by warm golden birthday sparklers.",
      },
      {
        id: "hero-7",
        title: "Golden Jubilee Dance",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=600&q=75",
        location: "Heritage Terrace",
        caption: "An unhurried slow dance under fairy lights marking an anniversary milestone.",
      },
      {
        id: "hero-8",
        title: "Grand Ballroom Gala",
        category: "events",
        imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=600&q=75",
        location: "Town Convention Center",
        caption: "Vibrant lighting and high-energy crowd moments captured cleanly.",
      },
      {
        id: "hero-9",
        title: "Campus Night Encore",
        category: "college-concerts",
        imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=75",
        location: "University Grounds",
        caption: "Electrifying live performance silhouettes bathed in concert spotlights.",
      },
    ],
    items: [
      // --- WEDDING (6 distinct photos, varied aspect ratios) ---
      {
        id: "gal-wed-1",
        title: "Vermilion Bridal Spotlight",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "tall",
        location: "Raj Darbar, Bhagalpur",
        caption: "Bridal heirloom lehenga, intricate kundan jewelry, and composed pre-jaymala serenity.",
      },
      {
        id: "gal-wed-2",
        title: "The Seven Sacred Pheras",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "landscape",
        location: "Vedic Mandap",
        caption: "Sacred vows circling the holy fire surrounded by showering rose petals.",
      },
      {
        id: "gal-wed-3",
        title: "Royal Courtyard Haldi",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Badi Khanjarpur",
        caption: "Warm sunlit blessings, fresh marigolds, and spontaneous family laughter.",
      },
      {
        id: "gal-wed-4",
        title: "Majestic Mandap Frame",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "wide",
        location: "Heritage Banquet",
        caption: "Crisp editorial composition capturing every ritual detail in rich cinematic tones.",
      },
      {
        id: "gal-wed-5",
        title: "Baraat Rhythm & Fireworks",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "square",
        location: "Main Procession Avenue",
        caption: "Nighttime dhol beats, sparklers, and joyful dancing under festive chandeliers.",
      },
      {
        id: "gal-wed-6",
        title: "Intricate Henna Story",
        category: "wedding",
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "tall",
        location: "Bride's Residence",
        caption: "Macro portrait detailing bridal bangles, traditional patterns, and warm glow.",
      },

      // --- BIRTHDAYS (6 distinct photos, varied aspect ratios) ---
      {
        id: "gal-bday-1",
        title: "Golden Candlelit Wishes",
        category: "birthdays",
        imageUrl: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Private Lounge, Bhagalpur",
        caption: "Glowing birthday candles and heartfelt cheers around the celebration table.",
      },
      {
        id: "gal-bday-2",
        title: "Confetti & Balloon Soiree",
        category: "birthdays",
        imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "landscape",
        location: "Skyline Party Deck",
        caption: "Joyful pastel balloon arches styled for milestone birthday portraits.",
      },
      {
        id: "gal-bday-3",
        title: "Midnight Sparkler Celebration",
        category: "birthdays",
        imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "tall",
        location: "Garden Lawn",
        caption: "Golden shimmer and bokeh lights as midnight cake cutting begins.",
      },
      {
        id: "gal-bday-4",
        title: "Signature Tiered Birthday Cake",
        category: "birthdays",
        imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "square",
        location: "Banquet Centerpiece",
        caption: "Macro culinary framing highlighting custom party tablescape details.",
      },
      {
        id: "gal-bday-5",
        title: "Making a Birthday Wish",
        category: "birthdays",
        imageUrl: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "wide",
        location: "Family Residence",
        caption: "Genuine surprise smiles surrounded by parents, cousins, and close friends.",
      },
      {
        id: "gal-bday-6",
        title: "Friends Toast Under Lights",
        category: "birthdays",
        imageUrl: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Rooftop Bistro",
        caption: "Warm evening laughter, clinking glasses, and candid birthday memories.",
      },

      // --- ANNIVERSARIES (6 distinct photos, varied aspect ratios) ---
      {
        id: "gal-anniv-1",
        title: "Sunset Horizon Embrace",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "landscape",
        location: "Ganga Waterfront",
        caption: "Golden hour reflections celebrating a decade of shared love and warmth.",
      },
      {
        id: "gal-anniv-2",
        title: "Twilight Couple Walk",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "tall",
        location: "Heritage Promenade",
        caption: "Quiet hand-in-hand stroll framed in soft romantic amber light.",
      },
      {
        id: "gal-anniv-3",
        title: "Silver Jubilee Chandelier Gala",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Grand Orchid Hall",
        caption: "25th anniversary reception couple portrait bathed in chandelier gold.",
      },
      {
        id: "gal-anniv-4",
        title: "Evening Romance Silhouette",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "wide",
        location: "Garden Courtyard",
        caption: "Effortless chemistry captured cleanly during an intimate anniversary shoot.",
      },
      {
        id: "gal-anniv-5",
        title: "Roses & Promise Details",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "square",
        location: "Candlelit Dinner Suite",
        caption: "Fresh roses and warm tabletop styling honoring a special milestone evening.",
      },
      {
        id: "gal-anniv-6",
        title: "Floral Canopy Vow Renewal",
        category: "anniversaries",
        imageUrl: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Botanical Terrace",
        caption: "Lush white floral pavilion styled for an anniversary family gathering.",
      },

      // --- EVENTS (6 distinct photos, varied aspect ratios) ---
      {
        id: "gal-evt-1",
        title: "Royal Banquet Tablescape",
        category: "events",
        imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "wide",
        location: "Imperial Hall, Bhagalpur",
        caption: "Architectural wide-angle coverage of gala dining decor before guest arrival.",
      },
      {
        id: "gal-evt-2",
        title: "Annual Cultural Convention",
        category: "events",
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "City Auditorium",
        caption: "Crisp stage documentation for keynote speakers, awards, and panel events.",
      },
      {
        id: "gal-evt-3",
        title: "Keynote Spotlight Session",
        category: "events",
        imageUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "landscape",
        location: "Business Summit Stage",
        caption: "Sharp low-light event photography capturing engaged audience moments.",
      },
      {
        id: "gal-evt-4",
        title: "Golden Confetti Finale",
        category: "events",
        imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "tall",
        location: "Open Air Arena",
        caption: "High-speed shutter action freezing golden confetti raining over celebration.",
      },
      {
        id: "gal-evt-5",
        title: "Chandelier Reception Evening",
        category: "events",
        imageUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "square",
        location: "Crystal Ballroom",
        caption: "Elegant lighting ambience curated for formal family and corporate evenings.",
      },
      {
        id: "gal-evt-6",
        title: "Starlit Garden Reception",
        category: "events",
        imageUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Clubhouse Gardens",
        caption: "Lush floral string lighting across an open-air evening community gala.",
      },

      // --- COLLEGE CONCERTS (6 distinct photos, varied aspect ratios) ---
      {
        id: "gal-conc-1",
        title: "Campus Fest Mainstage Roar",
        category: "college-concerts",
        imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "landscape",
        location: "Annual College Cultural Fest",
        caption: "Thousands of raised hands illuminated by sweeping concert stage beams.",
      },
      {
        id: "gal-conc-2",
        title: "Live Band Under Spotlights",
        category: "college-concerts",
        imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "tall",
        location: "Campus Amphitheater",
        caption: "Dramatic rim lighting silhouettes during an electrifying rock night set.",
      },
      {
        id: "gal-conc-3",
        title: "Laser Haze & Youth Energy",
        category: "college-concerts",
        imageUrl: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Engineering Fest Stage",
        caption: "Vibrant blue-amber atmospheric haze capturing peak festival euphoria.",
      },
      {
        id: "gal-conc-4",
        title: "Headliner Stage Drop",
        category: "college-concerts",
        imageUrl: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "wide",
        location: "University Grounds",
        caption: "Wide-angle panorama from backstage framing the entire roaring campus arena.",
      },
      {
        id: "gal-conc-5",
        title: "DJ Night Neon Pulse",
        category: "college-concerts",
        imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "square",
        location: "Convocation Night Stage",
        caption: "Crisp club-grade color capture bursting with dynamic lasers and confetti.",
      },
      {
        id: "gal-conc-6",
        title: "Acoustic & Encore Finale",
        category: "college-concerts",
        imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85",
        thumbnailUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=700&q=80",
        aspectRatio: "portrait",
        location: "Festival Main Arena",
        caption: "Unforgettable final chorus bathed in warm golden stage pyrotechnics.",
      },
    ],
  },
  ownerProfile: {
    name: "Bhaskendra Prasad",
    role: "Founder & Master Visual Director",
    experience: "16+ Years of Artistic Storytelling",
    portraitUrl: "/images/Owner.jpg",
    quote: "Every click is a sacred trust placed in our hands by a family.",
    bio: "Since founding Prasad Photo & Video Studio in Badi Khanjarpur, Bhaskendra Prasad has dedicated over 16 years to preserving genuine human emotion. Blending patience during timeless wedding rituals with modern 4K cinema craft, he personally leads every milestone shoot and oversees final print curation.",
    specialties: ["Wedding Direction", "4K Cinematography", "Color Grading", "Heirloom Framing"],
  },
  aboutPhilosophy: {
    mottoEyebrow: "Our Craft & Promise",
    mottoHeadline: "Preserving the heartbeat of every blessing, smile, and celebration for generations to come.",
    mottoSubline: "All Types of Photo Work — Guided by Light, Honesty & Warmth.",
    closingHeadline: "Let's Make Memories",
  },
};

