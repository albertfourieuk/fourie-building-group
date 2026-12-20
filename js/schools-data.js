/**
 * Fourie Building Group — Dedicated School & Kura Projects Data
 * ---------------------------------------------------------------------------
 * Each object in this array renders as its own standout School Showcase
 * section with dedicated multi-photo switching, lightbox zoom, and project
 * details.
 *
 * HOW TO ADD A NEW SCHOOL PROJECT LATER:
 * 1. Upload the school's photos into `assets/images/schools/`
 * 2. Copy one block below, paste it at the bottom of the array, and update
 *    the title, location, summary, specs, highlights, and image paths.
 */

window.FBG_SCHOOLS = [
  {
    id: "east-coast-kura",
    badge: "School Project 01",
    name: "East Coast Rural Kura",
    location: "East Coast, New Zealand",
    subtitle: "Dual Technology Classrooms & Covered Learning Verandah",
    summary:
      "As a preferred supplier for school projects, we delivered two purpose-built technology classrooms for a rural Kura on the East Coast—creating a bright, durable, state-of-the-art learning environment for local tamariki while coordinating remote logistics on schedule and on budget.",
    specs: [
      { label: "Delivery Scope", value: "2 Tech Classrooms" },
      { label: "Procurement", value: "Preferred School Supplier" },
      { label: "Focus", value: "Turnkey Build & Fit-Out" },
      { label: "Community", value: "Local Tamariki Learning Hub" }
    ],
    highlights: [
      "Architectural cedar cladding and wide covered outdoor learning verandah",
      "Acoustic plywood ceilings, purpose-built tech workbenches, and natural daylighting",
      "Careful remote-site project planning, health & safety, and subcontractor coordination"
    ],
    enquiryTopic: "School Projects",
    images: [
      {
        src: "assets/images/schools/kura-exterior.jpg",
        label: "Exterior & Verandah",
        alt: "Newly built rural New Zealand Kura technology classroom block with warm cedar cladding and covered timber deck"
      },
      {
        src: "assets/images/schools/kura-interior.jpg",
        label: "Tech Classroom Interior",
        alt: "Bright sunlit New Zealand school technology classroom with plywood acoustic ceiling, workbenches, and teal cabinetry"
      }
    ]
  },
  {
    id: "paengaroa-school",
    badge: "School Project 02",
    name: "Paengaroa School",
    location: "Bay of Plenty, New Zealand",
    subtitle: "Ministry of Education Building Works & Learning Space Upgrade",
    summary:
      "Awarded through the Ministry of Education procurement process, this Bay of Plenty school project focused on upgrading learning spaces with seamless indoor-outdoor flow, accessible timber verandah decks, and warm, quiet modern classrooms built around student wellbeing.",
    specs: [
      { label: "Client Sector", value: "Ministry of Education" },
      { label: "Location", value: "Paengaroa · Bay of Plenty" },
      { label: "Accessibility", value: "Compliant Deck & Ramp" },
      { label: "Execution", value: "Zero-Disruption Term Planning" }
    ],
    highlights: [
      "Covered hardwood learning verandah with accessible timber ramp and wide bi-fold doors",
      "Acoustic timber-slat ceilings, north-facing clerestory glazing, and built-in student seating",
      "Strict live-campus health & safety management coordinated around school terms"
    ],
    enquiryTopic: "School Projects",
    images: [
      {
        src: "assets/images/schools/paengaroa-exterior.jpg",
        label: "Learning Block Exterior",
        alt: "Upgraded Bay of Plenty primary school timber learning block with covered verandah and accessible ramp"
      },
      {
        src: "assets/images/schools/paengaroa-interior.jpg",
        label: "Modern Learning Interior",
        alt: "Sunlit primary school classroom interior with timber acoustic ceiling, window bench seating, and bright natural light"
      }
    ]
  }
];
