// ---------------------------------------------------------------------------
// Testimonials & reviews shown on the website
// ---------------------------------------------------------------------------
// clientTestimonials -> Home page  "Client Testimonials" section
// studentReviews     -> Our Story page  "Student Reviews" section
//
// Please add REAL quotes only (with the client's / student's permission).
// To add one, copy a block { ... }, paste it at the end of the list and
// change the text. The page layout adjusts automatically:
//   1–3 items  -> shown as cards in a row
//   4 or more  -> shown as a slow running row (pauses when you hover)
// ---------------------------------------------------------------------------

export const clientTestimonials = [
  {
    quote: "The CAFS™ programme and Blackthrone simulations elevated our entire AML analysis unit. The real-world transaction drills and SAR filing procedures gave our analysts the confidence to handle high-risk international audits.",
    name: "Global Head of Financial Crime",
    role: "Tier-1 UK FinTech & Electronic Money Institution",
    rating: 5
  },
  {
    quote: "ReTRRAC's Firm-Wide Risk Assessment templates and guidance helped us prepare our practice for ICAEW and HMRC supervisory review with zero findings. Outstanding professionalism and measured judgement.",
    name: "Senior Partner & MLRO",
    role: "Chartered Accounting Firm, Birmingham",
    rating: 5
  },
  {
    quote: "ReTRRAC transformed our practice's MLR 2017 compliance. Their Firm-Wide Risk Assessment and staff training gave us complete peace of mind during our supervisory audit.",
    name: "David M.",
    role: "Managing Partner, Chartered Accountants",
    rating: 5
  },
  {
    quote: "The CLM platform automated our customer screening across hundreds of jurisdictions with unmatched accuracy. Truly an enterprise-grade RegTech solution.",
    name: "Amina K.",
    role: "Head of Financial Crime, Neo-Bank",
    rating: 5
  }
  // ➜ Add more real client testimonials here, e.g.
  // ,{
  //   quote: "…",
  //   name: "Client name or job title",
  //   role: "Company / sector, City",
  //   rating: 5
  // }
];

export const studentReviews = [
  {
    quote: "The CAFS certification at ReTRRAC Academy gave me hands-on project experience with real sanctions databases and UBO structures that directly advanced my career.",
    name: "Liam O'Connor",
    role: "Compliance Officer & CAFS Graduate",
    rating: 5
  }
  // ➜ Add more real student reviews here, e.g.
  // ,{
  //   quote: "…",
  //   name: "Student name",
  //   role: "Course completed / current job",
  //   rating: 5
  // }
];

// ---------------------------------------------------------------------------
// Google reviews from the old website (retrrac.org – "Customer experience")
// ---------------------------------------------------------------------------
// type: 'student' -> shown on course pages under "Student Testimonials"
// type: 'team' / 'client' -> kept here for use elsewhere; not shown on course pages
//
// The old site only showed the first lines of each review ("Read more").
// Where a quote ends with "…", paste the full review text from Google to replace it.
// ---------------------------------------------------------------------------
export const googleReviewsSummary = { label: "Excellent", rating: 5, count: 30 };

export const googleReviews = [
  {
    quote: "I recently completed the AML & KYC course at ReTRRAC Global, and I am extremely impressed with the quality…",
    name: "Fazeelath Syeda",
    role: "Google Review",
    rating: 5,
    type: "student"
  },
  {
    quote: "I recently completed a course with Retrrac. The curriculum was well-structured and covered…",
    name: "Arshiya Sulthana",
    role: "Google Review",
    rating: 5,
    type: "student"
  },
  {
    quote: "I recently completed a course with ReTRRAC Global, and it was an exceptional experience. The training was…",
    name: "Sarang Kulkarni",
    role: "Google Review",
    rating: 5,
    type: "student"
  },
  {
    quote: "I recently completed the AML/KYC course at Retrrac, and I must say it was an outstanding experience…",
    name: "Dona Ghosal",
    role: "Google Review",
    rating: 5,
    type: "student"
  },
  {
    quote: "Before i get into course i have less knowledge about Aml and kyc process. Once i get into the [CAFS] course…",
    name: "Jagan Nathan",
    role: "Google Review – CAFS Student",
    rating: 5,
    type: "student"
  },
  {
    quote: "ReTRRAC Global had changed my career. After getting trained from ReTRRAC i got a good opportunity…",
    name: "Sangeetha Murali",
    role: "Google Review",
    rating: 5,
    type: "student"
  },
  {
    quote: "Very prompt and amazing, really happy with the organisation and learned a lot. Thanks",
    name: "Shajahane Farid",
    role: "Google Review",
    rating: 5,
    type: "student"
  },
  {
    quote: "I've had an incredible experience working at ReTRRAC. The work culture is supportive and collaborative…",
    name: "Ashwini Patil",
    role: "Google Review",
    rating: 5,
    type: "team"
  },
  {
    quote: "We are Joyalukkas jewellery retailer with 160 outlets in 11 countries. We have associated with…",
    name: "Jojan",
    role: "Google Review – Joyalukkas",
    rating: 5,
    type: "client"
  }
];