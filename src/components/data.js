export const NAV = [
  {grp: "Workflow", items: [
    {k: "dashboard", n: "Dashboard", ic: "home"},
    {k: "gigs", n: "My Gigs", ic: "briefcase", badge: 3},
    {k: "videos", n: "My Videos", ic: "video"},
    {k: "messages", n: "Support", ic: "inbox", badge: 2},
    {k: "schedule", n: "Schedule", ic: "calendar"},
  ]},
  {grp: "Earnings & Trust", items: [
    {k: "earnings", n: "Earnings", ic: "cash"},
    {k: "verification", n: "Verification", ic: "shield", newPill: true},
  ]},
  {grp: "Profile & Growth", items: [
    {k: "media-kit", n: "Media Kit", ic: "user"},
    {k: "creative-lab", n: "Creative Lab", ic: "spark", newPill: true},
    {k: "growth", n: "Growth Engine", ic: "rocket", newPill: true},
    {k: "settings", n: "Settings", ic: "setting"},
  ]},
];

export const ME = {
  nm: "Sarah J.",
  handle: "@sarahjcreates",
  tier: "Tier 2 · Trusted",
  rating: 4.9,
  ratingCount: 47,
  level: "Rising Creator",
  levelStage: 2,
  approvedJobs: 12,
  onTime: 96,
  qcPass: 91,
  profile: 70,
  city: "Brooklyn, NY",
  joined: "Jan 2025",
};

export const INVITATIONS = [
  {
    id: "INV-021", brand: "Bloom Café", logo: "peach",
    title: "Spring drinks — local visit",
    type: "Local · Brooklyn",
    platform: "TikTok", length: "9:16 · 30s",
    due: "May 14", expires: "22h",
    rights: "Paid + Affiliate · 12 mo",
    pay: 180, bonus: 30,
    fitScore: 94,
    status: "pending",
  },
  {
    id: "INV-022", brand: "Lume Sleep", logo: "lav",
    title: "Pillow review · skeptic-converts",
    type: "Sample shipped",
    platform: "Reels", length: "9:16 · 22s",
    due: "May 18", expires: "1d 6h",
    rights: "Paid only · 6 mo",
    pay: 220, bonus: 40,
    fitScore: 91,
    status: "pending",
  },
  {
    id: "INV-023", brand: "Trail Co.", logo: "mint",
    title: "Hiking POV — outdoor",
    type: "Sample shipping · arrives Mon",
    platform: "TikTok", length: "9:16 · 25s",
    due: "May 22", expires: "2d 4h",
    rights: "Paid + Organic · 12 mo",
    pay: 300, bonus: 50,
    fitScore: 88,
    status: "pending",
  },
];

export const ACTIVE_GIGS = [
  {
    id: "GIG-018", brand: "Halo & Co.", thumb: "peach",
    title: "Glow Serum 24 — Hook A",
    pay: 240, bonus: 40,
    stage: "Shooting guide ready",
    stageNum: 3, stageTotal: 5,
    nextAction: "Open shooting guide",
    status: "guide_ready",
    due: "Fri May 9 · 6pm PT",
    daysLeft: 3,
    progress: 60,
    grace: false,
    rights: "Paid + Affiliate · 12 mo",
    shipment: {state: "delivered", note: "Sample arrived Apr 28"},
  },
  {
    id: "GIG-019", brand: "Lume Sleep", thumb: "lav",
    title: "Pillow review",
    pay: 220, bonus: 40,
    stage: "Under ULAMAX QC · 14-point check",
    stageNum: 4, stageTotal: 5,
    nextAction: "Awaiting QC",
    status: "qc",
    due: "QC running",
    daysLeft: 0, progress: 80, grace: false,
    rights: "Paid only · 6 mo",
    shipment: {state: "confirmed", note: "Sample confirmed"},
    qcChecks: 10, qcTotal: 14,
  },
  {
    id: "GIG-020", brand: "Brewbar Coffee", thumb: "mint",
    title: "POV pour cut",
    pay: 95, bonus: 0,
    stage: "Revision requested · 2 brand notes",
    stageNum: 5, stageTotal: 5,
    nextAction: "Open feedback",
    status: "revision",
    due: "Wed May 7 · 11pm PT",
    daysLeft: 2,
    progress: 90,
    grace: false,
    rights: "Paid + Organic · 12 mo",
    shipment: {state: "n/a"},
    revisionNotes: 2,
  },
];

export const VIDEOS = [
  {id: "VID-301", title: "Halo Serum — Hook A reveal", brand: "Halo & Co.", slot: "Slot 1", status: "approved", pay: 240, version: "v3"},
  {id: "VID-302", title: "Lume pillow — testimony cut", brand: "Lume Sleep", slot: "Slot 1", status: "qc", pay: 220, version: "v2"},
  {id: "VID-303", title: "Brewbar — pour POV", brand: "Brewbar Coffee", slot: "Slot 2", status: "revision", pay: 95, version: "v2"},
  {id: "VID-304", title: "Mint Tea — morning routine", brand: "Mint Tea Co.", slot: "Slot 1", status: "approved", pay: 160, version: "v1"},
  {id: "VID-305", title: "Trail Co. — POV hike", brand: "Trail Co.", slot: "Slot 1", status: "pending", pay: 300, version: "—"},
  {id: "VID-306", title: "Sage Skincare — patch test", brand: "Sage Skincare", slot: "Slot 1", status: "approved", pay: 195, version: "v2"},
];

export const EARNINGS = {
  total: 4380,
  available: 240,
  pending: 420,
  thisMonth: 660,
  lastMonth: 720,
  paid30d: 1140,
  protected: 660,
  nextPayout: "Fri May 9",
  payoutMethod: "Visa ••4421",
  withdrawHistory: [
    {date: "Apr 28", amount: 480, method: "Visa ••4421", status: "paid"},
    {date: "Apr 14", amount: 320, method: "Visa ••4421", status: "paid"},
    {date: "Mar 30", amount: 540, method: "Visa ••4421", status: "paid"},
  ],
};

export const TICKETS = [
  {id: "T-104", subject: "Brewbar — revision feedback unclear", priority: "high", status: "pending_admin", brand: "Brewbar Coffee", updated: "12m ago", unread: true},
  {id: "T-103", subject: "Sample didn't arrive (Lume)", priority: "med", status: "resolved", brand: "Lume Sleep", updated: "2d ago", unread: false},
  {id: "T-101", subject: "Question about usage rights", priority: "low", status: "open", brand: null, updated: "5d ago", unread: false},
];

export const MESSAGES = [
  {who: "system", type: "info", text: "Ticket opened · routed to ULAMAX support", time: "May 5 · 9:14a"},
  {who: "creator", text: "Hi — the brand left two notes but they contradict each other. One says \"more energetic\" the other says \"slower pace.\" Which one wins?", time: "May 5 · 9:14a"},
  {who: "admin", text: "Hey Sarah — good catch. We've flagged this with the brand. The intent was \"slower hook, more energetic CTA\". I'll add timecodes to the feedback today.", time: "May 5 · 11:02a"},
  {who: "system", type: "info", text: "Brand feedback updated · timecodes added", time: "May 5 · 11:34a"},
  {who: "admin", text: "Updated — please check the new timecodes in the gig page. No charge for this revision per ULAMAX rules.", time: "May 5 · 11:34a"},
  {who: "creator", text: "Got it. Re-shooting today, will upload tonight 🙏", time: "May 5 · 12:18p"},
];

export const VERIFICATION = [
  {k: "email", l: "Email", v: "sarah@gmail.com", state: "verified", ts: "Apr 22"},
  {k: "phone", l: "Phone", v: "+1 (917) ••• 4421", state: "verified", ts: "Apr 22"},
  {k: "sample", l: "Sample reel", v: "30s vertical · skincare", state: "verified", ts: "Apr 24"},
  {k: "stripe", l: "Stripe Connect (payouts)", v: "Visa ••4421", state: "verified", ts: "Apr 25"},
  {k: "tiktok", l: "TikTok", v: "@sarahjcreates · 18.4k", state: "verified", ts: "Apr 22"},
  {k: "ig", l: "Instagram", v: "@sarah.j — needs link", state: "pending", ts: null},
  {k: "address", l: "Shipping address", v: "Brooklyn, NY 11201", state: "verified", ts: "Apr 25"},
  {k: "categories", l: "Content categories", v: "Skincare · Lifestyle · Food", state: "verified", ts: "Apr 22"},
];

export const SCHEDULE = {
  weeklyMax: 4,
  days: [
    {d: "Mon", on: true}, {d: "Tue", on: true}, {d: "Wed", on: true},
    {d: "Thu", on: false}, {d: "Fri", on: true}, {d: "Sat", on: true}, {d: "Sun", on: false},
  ],
  blocked: [
    {date: "May 12 – May 15", reason: "Travel — Miami"},
    {date: "Jun 3", reason: "Personal day"},
  ],
};

export const CREATIVE_TIPS = {
  current: {gig: "Glow Serum 24 — Hook A", brand: "Halo & Co."},
  blocks: [
    {l: "MUST SHOW", items: ["Bottle held to camera, 1+ second", "Verbal mention of \"24\"", "CTA frame, 3-frame minimum"]},
    {l: "CTA", items: ["\"Tap link in bio\"", "End on bottle close-up", "Show price tag if comfortable"]},
    {l: "DO NOT SAY", items: ["\"Cures acne\"", "\"Anti-aging\"", "\"Medical grade\"", "\"FDA-approved\""]},
    {l: "DISCLAIMERS", items: ["Add \"#paidpartnership\" tag", "Mention your skin type briefly", "Disclose if you got the sample free"]},
  ],
};

export const KNOWLEDGE = [
  {cat: "TikTok Rules", title: "Why your hook fails in 0–3s", excerpt: "The first frame is the only frame that matters. Open in motion, not on a static frame.", read: "3 min", isNew: true},
  {cat: "QC Pass Tips", title: "What ULAMAX checks for in 14 points", excerpt: "Audio, lighting, hook arousal, brand fidelity… all 14 with examples.", read: "5 min", isNew: false},
  {cat: "Trend Ideas", title: "Skincare hooks that worked in April", excerpt: "Top 6 hook patterns from approved skincare creators this month.", read: "4 min", isNew: true},
  {cat: "Platform", title: "Reels vs TikTok — what to crop differently", excerpt: "Same content, two cuts. Here's the cheat sheet.", read: "2 min", isNew: false},
];

export const MEDIA_KIT = {
  handle: "ulamax.co/c/sarahjcreates",
  bannerColor: "peach",
  bio: "Brooklyn-based UGC creator · skincare + food + lifestyle · I make hooks that convert.",
  socials: [
    {p: "TikTok", h: "@sarahjcreates", n: "18.4k"},
    {p: "Instagram", h: "@sarah.j", n: "5.2k"},
  ],
  portfolio: [
    {nm: "Halo Serum — hero", thumb: "peach"},
    {nm: "Lume — review", thumb: "lav"},
    {nm: "Mint Tea — POV", thumb: "mint"},
    {nm: "Brewbar — pour", thumb: "butter"},
  ],
};

export const GROWTH = {
  profileScore: 70,
  matchScore: 88,
  caps: [
    {l: "Ad Access", state: "ok", note: "Whitelisting allowed"},
    {l: "Deliverables", state: "ok", note: "9:16 · 1:1 · 4:5"},
    {l: "Compliance", state: "ok", note: "0 flags · clean"},
    {l: "Platforms", state: "warn", note: "Add Instagram link"},
    {l: "Pricing", state: "warn", note: "Set base rate"},
    {l: "Proof", state: "ok", note: "3 portfolio items"},
  ],
  insights: [
    "You match best with skincare + food brands paying $180–$350.",
    "Hook style: \"skeptic-converts\" performs +24% above your average.",
    "Add a sample-test gig type to unlock 6 new brand pools.",
  ],
};

export const PRICING = {
  base: 180, hookOnly: 90, withCTA: 220,
  whitelisting: 80, exclusivity: 250, rushFee: 60,
  confidence: "moderate",
};

export const EQUIPMENT = [
  {k: "phone", l: "Phone", v: "iPhone 15 Pro · 4K"},
  {k: "ring", l: "Ring light", v: "Yes · adjustable"},
  {k: "tripod", l: "Tripod", v: "Yes"},
  {k: "mic", l: "External mic", v: "Yes · Rode Wireless"},
  {k: "softbox", l: "Softbox / lighting kit", v: "No"},
  {k: "gimbal", l: "Gimbal", v: "No"},
  {k: "edit", l: "Editing app", v: "CapCut · Premiere"},
  {k: "color", l: "Color grading skill", v: "Intermediate"},
];

export const TASK_LEVELS = [
  {k: "newbie", l: "Newbie", n: 0, locked: false, done: true},
  {k: "rising", l: "Rising", n: 1, locked: false, done: true},
  {k: "creator", l: "Creator", n: 2, locked: false, done: false, current: true},
  {k: "star", l: "Star", n: 3, locked: true, done: false},
];

export const CREATOR_LEVEL = {
  current: "T2 Pro",
  next: "T3 Expert",
  xp: 0, xpMax: 100,
  metRequirements: 1, totalRequirements: 5,
  priceMultiplier: 1.0,
  nextPriceMultiplier: 1.35,
  requirements: [
    {l: "Completed Jobs", current: 0, target: 8, op: ">=", unit: "", met: false},
    {l: "On-time Rate", current: 0, target: 90, op: ">=", unit: "%", met: false},
    {l: "QC Pass Rate", current: 0, target: 80, op: ">=", unit: "%", met: false},
    {l: "Must-have Shot Completion", current: 0, target: 95, op: ">=", unit: "%", met: false},
    {l: "Revisions needed after review", current: 0, target: 1.5, op: "<=", unit: "", met: true},
  ],
  blockedReason: "Not eligible for T3 because Completed Jobs, On-time Rate, QC Pass Rate are below threshold.",
  unlocks: ["Supplement content", "Retargeting campaigns", "Amazon video"],
  helpNote: "Tier progression requires both volume and quality.",
};
