export const siteConfig = {
  name: "Veridian",
  tagline: "Dental billing, refined.",
  description:
    "Premium dental billing services for modern practices. Accurate claims, faster reimbursements, less admin.",
  url: "https://veridian.example.com",
} as const;

export const headerActions = {
  cta: { label: "Book a demo", href: "/contact" },
} as const;

export const closingCtaContent = {
  headline: "Ready to stop chasing claims?",
  subhead:
    "See how Veridian can simplify billing for your practice — with a team that handles the details.",
  primary: { label: "Book a demo", href: "/contact" },
  secondary: { label: "Launch the sandbox", href: "/sandbox" },
} as const;

export const footerNavigation = {
  product: [
    { label: "Claims management", href: "/product/claims" },
    { label: "Insurance verification", href: "/product/eligibility" },
    { label: "Patient payments", href: "/product/payments" },
    { label: "AR recovery", href: "/product/ar-recovery" },
    { label: "Reporting & analytics", href: "/product/reporting" },
  ],
  solutions: [
    { label: "Solo & private practices", href: "/solutions/solo" },
    { label: "Group practices & DSOs", href: "/solutions/groups" },
    { label: "Specialty practices", href: "/solutions/specialty" },
    { label: "New & growing practices", href: "/solutions/new-practices" },
  ],
  platform: [
    { label: "Playground", href: "/playground" },
    { label: "Sandbox", href: "/sandbox" },
    { label: "Revenue analyzer", href: "/revenue-analyzer" },
    { label: "Pricing", href: "/pricing" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Integrations", href: "/integrations" },
    { label: "Security", href: "/security" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Blog", href: "/blog" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Help center", href: "/help" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
    { label: "Security", href: "/security" },
  ],
} as const;

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" as const },
  { label: "X", href: "https://x.com", icon: "x" as const },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" as const },
] as const;

export const footerDisclaimer =
  "Veridian provides dental billing and revenue cycle management services. This site is for informational purposes and does not constitute medical or legal advice.";
