/* ==========================================================================
   SWAHILI COMMUNITY GROUP OF NORTH CAROLINA (SCGNC)
   Application Data Model
   ========================================================================== */

const SCGNC_DATA = {
  organization: {
    name: "Swahili Community Group of North Carolina",
    shortName: "SCGNC",
    motto: "Umoja ni Nguvu • Utamaduni na Maendeleo",
    founded: "2016",
    logoUrl: "https://static.wixstatic.com/media/53bc65_d381d9cd9a0c471abc15d24eff7f8d01~mv2.jpg",
    bannerUrl: "https://static.wixstatic.com/media/53bc65_2489f48e16cb46899106c0a8f9ac317a~mv2.png",
    address: {
      poBox: "P.O. Box 1741",
      city: "Cary",
      state: "NC",
      zip: "27512",
      full: "P.O. Box 1741, Cary, NC 27512"
    },
    emails: {
      secretary: "scgsecretary2020@gmail.com",
      treasury: "swahilicg2016@gmail.com",
      general: "info@swahilicommunitygroupnc.org"
    },
    zelle: "swahilicg2016@gmail.com",
    cashapp: "$SCGNC2020",
    serviceAreas: [
      "Cary", "Raleigh", "Durham", "Chapel Hill", "Morrisville", 
      "Apex", "Greensboro", "Winston-Salem", "Charlotte"
    ]
  },

  committee: [
    {
      id: "lucy-kuria",
      name: "Lucy Kuria",
      role: "Chairperson",
      category: "executive",
      phone: "919-802-1113",
      email: "ikuria@yahoo.com",
      bio: "Leading SCGNC with dedication to unifying East Africans across North Carolina, fostering community welfare, cultural preservation, and institutional partnerships.",
      initials: "LK"
    },
    {
      id: "peter-gachanja",
      name: "Peter Gachanja",
      role: "Vice-Chairperson",
      category: "executive",
      phone: "919-622-4741",
      email: "Peter_gachanja@yahoo.com",
      bio: "Assisting executive leadership in strategic community programs, emergency welfare response, and inter-diaspora outreach across the Triangle area.",
      initials: "PG"
    },
    {
      id: "lenora-ochieng",
      name: "Lenora Ochieng",
      role: "Secretary",
      category: "executive",
      phone: "919-986-4968",
      email: "scgsecretary2020@gmail.com",
      bio: "Directing general correspondence, record keeping, community notices, and official secretarial affairs for SCGNC.",
      initials: "LO"
    },
    {
      id: "joyce-gor",
      name: "Joyce Gor",
      role: "Vice-Secretary",
      category: "executive",
      phone: "Contact via Email",
      email: "scgsecretary2020@gmail.com",
      bio: "Supporting the Secretariat with meeting proceedings, member communication, documentation, and archival management.",
      initials: "JG"
    },
    {
      id: "violet-osewe",
      name: "Violet Osewe",
      role: "Treasurer",
      category: "executive",
      phone: "Contact via Email",
      email: "swahilicg2016@gmail.com",
      bio: "Managing fiscal transparency, financial reporting, membership dues, and the community emergency welfare fund.",
      initials: "VO"
    }
  ],

  pillars: [
    {
      id: "welfare",
      icon: "fas fa-hands-helping",
      title: "Emergency & Bereavement Welfare",
      swahiliTitle: "Ustawi na Mfuko wa Rambirambi",
      description: "Providing vital compassion, rapid financial solidarity, and logistical support to member families facing bereavement, critical illness, or severe emergencies in North Carolina.",
      highlights: [
        "Rapid family bereavement solidarity fund",
        "Hospital visitation & crisis coordination",
        "Repatriation logistical assistance",
        "Compassionate community support network"
      ]
    },
    {
      id: "culture",
      icon: "fas fa-drum",
      title: "Cultural Heritage & Kiswahili Academy",
      swahiliTitle: "Utamaduni na Lugha ya Kiswahili",
      description: "Celebrating rich East African traditions, teaching Kiswahili language to youth, hosting cultural exhibitions, and commemorating national heritage celebrations.",
      highlights: [
        "Youth & Adult Swahili language classes",
        "Annual Swahili Heritage Cultural Festival",
        "Traditional music, drums, and dance workshops",
        "East African cuisine cooking masterclasses"
      ]
    },
    {
      id: "youth",
      icon: "fas fa-graduation-cap",
      title: "Youth Mentorship & STEM Excellence",
      swahiliTitle: "Elimu na Malezi ya Vijana",
      description: "Empowering our next generation through academic tutoring, college preparation, STEM & coding bootcamps, and professional career mentorship.",
      highlights: [
        "High school to university transition coaching",
        "Career exploration panels with NC professionals",
        "Youth leadership councils & volunteer credits",
        "Academic excellence recognition awards"
      ]
    },
    {
      id: "integration",
      icon: "fas fa-home",
      title: "Newcomer Relocation & Integration",
      swahiliTitle: "Ukaribisho na Makazi Mapya",
      description: "Welcoming new East African individuals and families arriving in North Carolina with housing navigation, school enrollment guidance, and public service resources.",
      highlights: [
        "Welcome buddy system for newly relocated families",
        "Guidance on local schools, DMV, and healthcare",
        "Community orientation packages",
        "Neighborhood networking circles"
      ]
    },
    {
      id: "sports",
      icon: "fas fa-futbol",
      title: "Sports & Community Festivals",
      swahiliTitle: "Michezo na Sherehe za Umoja",
      description: "Bringing generations together through our annual Diaspora Soccer Cup, family barbecue picnics, walking clubs, and festive year-end galas.",
      highlights: [
        "Annual North Carolina East African Soccer Cup",
        "Family summer barbecue & sports day in Cary",
        "End of Year Gala & Cultural Dinner Dance",
        "Wellness walks and community fitness groups"
      ]
    },
    {
      id: "business",
      icon: "fas fa-briefcase",
      title: "Business & Professional Directory",
      swahiliTitle: "Biashara na Maendeleo ya Kiuchumi",
      description: "Promoting diaspora-owned businesses, fostering entrepreneurship workshops, and creating professional networking opportunities across the Triangle region.",
      highlights: [
        "SCGNC Verified Diaspora Business Directory",
        "Networking breakfasts and business showcases",
        "Financial literacy and investment seminars",
        "Collaborative vendor opportunities at events"
      ]
    }
  ],

  documents: [
    {
      id: "doc-constitution",
      title: "S.C.G. Constitution (Official Amended Edition)",
      category: "Governance",
      format: "PDF",
      size: "2.4 MB",
      date: "Adopted 2020",
      description: "The supreme governing document of the Swahili Community Group NC, defining organizational objectives, membership rights, executive roles, and operational principles.",
      downloadUrl: "assets/SCG_Constitution_2020.pdf",
      canPreview: true
    },
    {
      id: "doc-bylaws",
      title: "S.C.G. Official By-Laws & Code of Conduct",
      category: "Governance",
      format: "PDF",
      size: "1.8 MB",
      date: "Updated 2021",
      description: "Operational guidelines, welfare disbursement procedures, meeting protocols, and standards of conduct for all registered members.",
      downloadUrl: "assets/SCG_ByLaws_2021.pdf",
      canPreview: true
    },
    {
      id: "doc-registration-form",
      title: "Official Member Registration Form",
      category: "Membership",
      format: "DOCX / PDF",
      size: "450 KB",
      date: "Current",
      description: "Printable and fillable membership registration document for new families and individuals joining the community.",
      downloadUrl: "assets/SCG_Member_Registration_Form.pdf",
      canPreview: true
    },
    {
      id: "doc-welfare-policy",
      title: "Emergency & Bereavement Welfare Policy Guidelines",
      category: "Welfare",
      format: "PDF",
      size: "820 KB",
      date: "2022",
      description: "Clear criteria, waiting periods, payout amounts, and verification steps for emergency and bereavement support claims.",
      downloadUrl: "assets/SCG_Welfare_Policy.pdf",
      canPreview: true
    },
    {
      id: "doc-agm-minutes",
      title: "Annual General Meeting (AGM) Report & Financial Summary",
      category: "Reports",
      format: "PDF",
      size: "1.2 MB",
      date: "Recent",
      description: "Summary of community achievements, welfare distributions, treasurer reports, and approved resolutions from the last AGM.",
      downloadUrl: "assets/SCG_AGM_Report.pdf",
      canPreview: true
    }
  ],

  events: [
    {
      id: "event-heritage-festival",
      title: "Annual Swahili Heritage & Cultural Celebration",
      swahiliTitle: "Tamasha la Utamaduni wa Kiswahili",
      category: "Cultural",
      icon: "fas fa-drum",
      month: "OCT",
      day: "24",
      time: "4:00 PM - 10:00 PM EST",
      location: "Cary Arts Center / Triangle Amphitheater, NC",
      description: "A celebration of East African heritage featuring authentic live music, traditional dance, Swahili poetry, kid's storytelling, and East African cuisines (nyama choma, pilau, sambusa, mandazi).",
      rsvpAvailable: true
    },
    {
      id: "event-diaspora-cup",
      title: "East African Diaspora Unity Soccer Cup & BBQ",
      swahiliTitle: "Kombe la Mpira wa Miguu na Barbecue",
      category: "Sports",
      icon: "fas fa-futbol",
      month: "JUL",
      day: "18",
      time: "10:00 AM - 6:00 PM EST",
      location: "Fred G. Bond Metro Park, Cary, NC",
      description: "Friendly soccer tournament between community teams from Kenya, Tanzania, Uganda, Rwanda, Burundi, and friends. Family picnic, music, and social games.",
      rsvpAvailable: true
    },
    {
      id: "event-youth-bootcamp",
      title: "Youth STEM, Education & Career Mentorship Day",
      swahiliTitle: "Warsha ya Elimu na Teknolojia kwa Vijana",
      category: "Youth",
      icon: "fas fa-graduation-cap",
      month: "SEP",
      day: "12",
      time: "1:00 PM - 5:00 PM EST",
      location: "Morrisville Community Center, NC",
      description: "Educational workshop, college application coaching, and mentorship with East African professionals working in the Research Triangle Park area.",
      rsvpAvailable: true
    },
    {
      id: "event-agm-meeting",
      title: "Annual General Meeting (AGM) & Community Forum",
      swahiliTitle: "Mkutano Mkuu wa Mwaka",
      category: "Governance",
      icon: "fas fa-users-rectangle",
      month: "NOV",
      day: "14",
      time: "2:00 PM - 6:00 PM EST",
      location: "Cary Community Center & Virtual Stream",
      description: "Reviewing the year's welfare impact, financial accountability report, electing committee representatives, and voting on community initiatives.",
      rsvpAvailable: true
    }
  ],

  // Blank gallery array ready for user's personal photos
  gallery: [],

  proverbs: [
    { swahili: "Umoja ni nguvu, utengano ni udhaifu.", english: "Unity is strength, division is weakness." },
    { swahili: "Mtu ni watu.", english: "A person is truly a person through other people." },
    { swahili: "Harambee huleta heri.", english: "Pulling together brings blessings and success." },
    { swahili: "Kidole kimoja hakivunji chawa.", english: "A single finger cannot crush a grain of corn (collaboration is essential)." },
    { swahili: "Akili ni mali.", english: "Wisdom and knowledge are true wealth." }
  ],

  faqs: [
    {
      q: "Who is eligible to join the Swahili Community Group of North Carolina?",
      a: "Membership is warmly open to all East Africans (including individuals from Kenya, Tanzania, Uganda, Rwanda, Burundi, South Sudan, DRC, and neighboring nations), their spouses, families, and friends residing across North Carolina."
    },
    {
      q: "How does the Emergency & Bereavement Welfare Fund work?",
      a: "The Welfare Fund provides direct financial solidarity and compassionate assistance to member families during times of bereavement (death of an immediate member or immediate family dependent) or catastrophic emergencies, following our approved by-laws."
    },
    {
      q: "What are the annual membership fees?",
      a: "Annual dues are $100 for a Family membership (covering household, spouse, and dependent children), $50 for Individual membership, and $25 for Students/Seniors. Lifetime Patron options are also available."
    },
    {
      q: "How can I register as a new member?",
      a: "You can register online instantly through our Digital Membership Portal on this website, or download the printable PDF/Word form and submit it to the Secretariat with your dues."
    },
    {
      q: "How can I volunteer for upcoming events or committee programs?",
      a: "We welcome passionate volunteers! You can indicate your areas of interest (event planning, youth tutoring, sports coordination, cultural showcase) through our contact form or during registration."
    }
  ]
};
