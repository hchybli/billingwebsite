export type BlogAuthor = {
  name: string;
  role: string;
};

export type BlogContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string };

export type BlogDemoId =
  | "claim-scrubber"
  | "eligibility-check"
  | "payment-request"
  | "ar-recovery";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  featured?: boolean;
  imageClass: string;
  author: BlogAuthor;
  content: BlogContentBlock[];
  demoId?: BlogDemoId;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "reduce-dental-claim-denials",
    title: "How to reduce dental claim denials in 30 days",
    excerpt:
      "Most denials aren't mysterious — they're predictable. Here's where they come from and what fixes them fastest.",
    category: "Claims",
    readTime: "6 min read",
    publishedAt: "2025-05-12",
    featured: true,
    demoId: "claim-scrubber",
    imageClass: "from-primary/20 via-primary-muted to-background",
    author: { name: "Casey Nguyen", role: "Head of Billing Operations" },
    content: [
      {
        type: "p",
        text: "Denials cost dental practices more than the reimbursement itself. Every rejected claim means staff time on hold, resubmissions, and delayed cash flow — often for errors that could have been caught before submission.",
      },
      {
        type: "h2",
        text: "The three denial patterns we see most",
      },
      {
        type: "p",
        text: "Coding mismatches between the procedure and tooth number account for roughly a third of first-pass rejections. Missing or expired eligibility is another large bucket. The rest tends to be attachment and narrative issues — especially in specialty practices.",
      },
      {
        type: "p",
        text: "The fix isn't working harder after the denial. It's building a pre-submission checklist: verify benefits, scrub codes against the treatment plan, and confirm payer-specific requirements before the claim leaves your system.",
      },
      {
        type: "h2",
        text: "What changes in the first 30 days",
      },
      {
        type: "p",
        text: "Practices that implement systematic scrubbing typically see denial rates drop within the first billing cycle. The second cycle is where AR starts to clear — because fewer new denials are entering the queue while old ones get worked.",
      },
      {
        type: "p",
        text: "You don't need new software to start. You need a consistent process and someone accountable for every claim until it's paid.",
      },
    ],
  },
  {
    slug: "eligibility-verification-before-appointments",
    title: "Why eligibility verification matters before every appointment",
    excerpt:
      "Checking benefits at checkout is too late. Here's what a pre-visit verification workflow prevents.",
    category: "Eligibility",
    readTime: "4 min read",
    publishedAt: "2025-04-28",
    demoId: "eligibility-check",
    imageClass: "from-teal-900/10 via-primary-muted/80 to-background",
    author: { name: "Morgan Patel", role: "Head of Client Success" },
    content: [
      {
        type: "p",
        text: "The front desk shouldn't be the last line of defense for insurance coverage. When eligibility is verified the morning of — or the day before — an appointment, your team knows exactly what the patient owes and what's covered before anyone sits in the chair.",
      },
      {
        type: "h2",
        text: "Surprises at checkout erode trust",
      },
      {
        type: "p",
        text: "Patients remember the bill they didn't expect far longer than the quality of care. Most surprise balances trace back to stale eligibility data: a plan that changed, a deductible that reset, or a frequency limit the team didn't catch.",
      },
      {
        type: "p",
        text: "Automated verification pulls current benefit details — remaining maximum, deductible status, and coverage percentages — without a 20-minute hold with the payer.",
      },
    ],
  },
  {
    slug: "choosing-a-dental-billing-partner",
    title: "What to look for in a dental billing partner",
    excerpt:
      "Outsourcing billing is a big decision. These are the questions worth asking before you sign.",
    category: "Practice management",
    readTime: "5 min read",
    publishedAt: "2025-04-03",
    imageClass: "from-foreground/5 via-border to-background",
    author: { name: "Alex Rivera", role: "Co-founder & CEO" },
    content: [
      {
        type: "p",
        text: "Not all billing services are built for dental. General RCM vendors often miss specialty codes, attachment requirements, and the payer quirks that define whether a claim gets paid on the first pass.",
      },
      {
        type: "h2",
        text: "Ask about ownership, not just software",
      },
      {
        type: "p",
        text: "The best partners own outcomes — denials, follow-ups, and AR included. Software alone doesn't fix a rejection backlog. You need people who understand dental billing and are accountable for every dollar.",
      },
      {
        type: "p",
        text: "Ask for clean claim rates, average days in AR, and how they handle denials. Request references from practices similar to yours in size and specialty.",
      },
    ],
  },
  {
    slug: "understanding-ar-aging",
    title: "Understanding AR aging: when to escalate patient collections",
    excerpt:
      "Not every overdue balance needs the same approach. A simple framework for aging buckets and follow-up timing.",
    category: "Collections",
    readTime: "5 min read",
    publishedAt: "2025-03-15",
    demoId: "ar-recovery",
    imageClass: "from-primary/10 via-background to-primary-muted/40",
    author: { name: "Riley Chen", role: "Head of Revenue Cycle" },
    content: [
      {
        type: "p",
        text: "Accounts receivable aging tells you where money is stuck — but the action depends on the bucket. A 30-day balance from an unpaid copay needs a different touch than a 90-day insurance underpayment.",
      },
      {
        type: "h2",
        text: "Insurance vs. patient balances",
      },
      {
        type: "p",
        text: "Insurance AR should be worked with payer follow-up, corrected resubmissions, and escalation to rep contacts. Patient AR responds to clear statements, text and email payment links, and consistent cadence — not a single statement and silence.",
      },
      {
        type: "p",
        text: "Practices that automate patient outreach recover 20–30% more from aging buckets without adding front-desk hours.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedPost(): BlogPost {
  return blogPosts.find((post) => post.featured) ?? blogPosts[0];
}

export function getRelatedPosts(slug: string, limit = 2): BlogPost[] {
  const current = getBlogPost(slug);
  if (!current) return blogPosts.slice(0, limit);

  const sameCategory = blogPosts.filter(
    (post) => post.slug !== slug && post.category === current.category
  );
  const others = blogPosts.filter(
    (post) => post.slug !== slug && post.category !== current.category
  );

  return [...sameCategory, ...others].slice(0, limit);
}
