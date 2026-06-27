export type NavLinkItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavDropdown = {
  type: "dropdown";
  id: string;
  label: string;
  items: NavLinkItem[];
};

export type NavDirectLink = {
  type: "link";
  label: string;
  href: string;
};

export type NavItem = NavDropdown | NavDirectLink;

export function isNavDropdown(item: NavItem): item is NavDropdown {
  return item.type === "dropdown";
}

export const productNavItems: NavLinkItem[] = [
  {
    label: "Claims management",
    href: "/product/claims",
    description: "Submit clean claims the first time — fewer denials, faster reimbursement.",
  },
  {
    label: "Insurance verification",
    href: "/product/eligibility",
    description: "Real-time benefit checks — no more phone calls to payers.",
  },
  {
    label: "Patient payments",
    href: "/product/payments",
    description: "Text and email payment requests with card-on-file support.",
  },
  {
    label: "AR recovery",
    href: "/product/ar-recovery",
    description: "Automated follow-up on aging balances until every dollar is collected.",
  },
  {
    label: "Reporting & analytics",
    href: "/product/reporting",
    description: "Live visibility into collections, claims, and practice performance.",
  },
];

export const solutionsNavItems: NavLinkItem[] = [
  {
    label: "Solo & private practices",
    href: "/solutions/solo",
    description: "Full-cycle billing without hiring a dedicated team.",
  },
  {
    label: "Group practices & DSOs",
    href: "/solutions/groups",
    description: "Standardized billing and roll-up reporting across locations.",
  },
  {
    label: "Specialty practices",
    href: "/solutions/specialty",
    description: "Complex claims, attachments, and specialty coding handled correctly.",
  },
  {
    label: "New & growing practices",
    href: "/solutions/new-practices",
    description: "Get billing right from day one with scalable workflows.",
  },
];

export const resourcesNavItems: NavLinkItem[] = [
  {
    label: "Blog",
    href: "/blog",
    description: "Insights on billing, collections, and practice operations.",
  },
  {
    label: "Case studies",
    href: "/case-studies",
    description: "Real results from practices on Veridian.",
  },
  {
    label: "Help center",
    href: "/help",
    description: "Answers to common questions about onboarding and billing.",
  },
];

export const exploreNavItems: NavLinkItem[] = [
  {
    label: "Playground",
    href: "/playground",
    description: "Try every interactive demo in one hub — no signup.",
  },
  {
    label: "Sandbox",
    href: "/sandbox",
    description: "Full-size demo workspace with deep links to each simulation.",
  },
  {
    label: "Revenue analyzer",
    href: "/revenue-analyzer",
    description: "Estimate recovered revenue and staff time with your numbers.",
  },
];

export const mainNavigation: NavItem[] = [
  { type: "dropdown", id: "product", label: "Product", items: productNavItems },
  { type: "dropdown", id: "solutions", label: "Solutions", items: solutionsNavItems },
  { type: "dropdown", id: "explore", label: "Explore", items: exploreNavItems },
  { type: "link", label: "Pricing", href: "/pricing" },
  { type: "dropdown", id: "resources", label: "Resources", items: resourcesNavItems },
  { type: "link", label: "About", href: "/about" },
];

export const mobileAccordionSections = mainNavigation.filter(isNavDropdown);

export const mobileDirectLinks = mainNavigation.filter(
  (item): item is NavDirectLink => item.type === "link"
);
