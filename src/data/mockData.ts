import type { AppState } from "@/types";

const today = new Date();
const formatDate = (daysOffset: number, hour: number, minute = 0) => {
  const d = new Date(today);
  d.setDate(d.getDate() + daysOffset);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

const formatDay = (daysOffset: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split("T")[0];
};

export const seedData: AppState = {
  accounts: [
    {
      id: "acme-corp",
      name: "Acme Corp",
      healthScore: 42,
      engagementScore: 38,
      adoptionScore: 32,
      adoptionDetail: "32% of 150 licensed seats active (48 users) · repo onboarding paused",
      supportHealthScore: 48,
      supportDetail: "6 open tickets · 2 escalated · sentiment mixed",
      renewalRiskScore: 78,
      renewalDetail: "118 days to renewal · trend: declining",
      useCase: "Automated PR review for a 200-engineer monorepo",
      product: "CodeRabbit Pro + GitHub Enterprise",
      contacts: [
        {
          id: "c1",
          name: "Sarah Chen",
          persona: "Engineering Leader",
          role: "VP Engineering",
          email: "sarah.chen@acmecorp.com",
        },
        {
          id: "c2",
          name: "Marcus Webb",
          persona: "Platform Engineer",
          role: "Staff Engineer",
          email: "marcus.webb@acmecorp.com",
        },
        {
          id: "c3",
          name: "Priya Nair",
          persona: "Security",
          role: "Director of AppSec",
          email: "priya.nair@acmecorp.com",
        },
      ],
      risks: [
        "Champion (Marcus) flagged internal build-vs-buy evaluation for AI code review",
        "Security team raised concerns about data residency in EU repos",
        "PR merge velocity dropped 18% over last 30 days",
      ],
      whitespace: [
        {
          id: "w1",
          team: "Mobile (iOS/Android)",
          productArea: "CodeRabbit for mobile PRs",
          estimatedValue: "$45K ARR",
          notes: "Mobile team still doing manual reviews — Marcus mentioned interest",
        },
        {
          id: "w2",
          team: "Data Platform",
          productArea: "Custom review rules for Spark jobs",
          estimatedValue: "$28K ARR",
          notes: "Untapped — no champion yet in data org",
        },
      ],
      champion: {
        name: "Marcus Webb",
        title: "Staff Engineer, Developer Experience",
        notes:
          "Original internal advocate. Still friendly but less active since reorg. Key to reversing churn risk.",
        referralPotential: "medium",
      },
      emailThreads: [
        {
          id: "et1",
          subject: "Re: CodeRabbit usage review",
          date: formatDay(-2),
          preview:
            "Hi — our team is pausing new repo onboarding until we finish the internal eval...",
          direction: "inbound",
        },
        {
          id: "et2",
          subject: "QBR follow-up action items",
          date: formatDay(-14),
          preview: "Thanks for the session. Attaching the security questionnaire responses...",
          direction: "outbound",
        },
      ],
    },
    {
      id: "nimbus-io",
      name: "Nimbus.io",
      healthScore: 55,
      engagementScore: 44,
      adoptionScore: 25,
      adoptionDetail: "25% of 40 licensed seats active (10 users) · 3 of 12 repos connected",
      supportHealthScore: 68,
      supportDetail: "2 open tickets · sentiment neutral",
      renewalRiskScore: 65,
      renewalDetail: "87 days to renewal · trend: at risk (budget review pending)",
      useCase: "CI-integrated code review for fast-moving startup",
      product: "CodeRabbit Team",
      contacts: [
        {
          id: "c4",
          name: "Jake Morrison",
          persona: "Founding Engineer",
          role: "CTO",
          email: "jake@nimbus.io",
        },
        {
          id: "c5",
          name: "Elena Vasquez",
          persona: "Engineering Manager",
          role: "EM, Platform",
          email: "elena@nimbus.io",
        },
      ],
      risks: [
        "Budget freeze rumored for Q3 — Jake mentioned 'tightening tooling spend'",
        "Only 3 of 12 repos connected; low activation across org",
        "Competitor (Graphite) demo scheduled internally per Gong",
      ],
      whitespace: [
        {
          id: "w3",
          team: "Frontend",
          productArea: "Design system PR reviews",
          estimatedValue: "$18K ARR",
          notes: "Elena interested in linting rules for component library",
        },
      ],
      champion: {
        name: "Jake Morrison",
        title: "CTO & Co-founder",
        notes:
          "Signed the original deal but delegating day-to-day to Elena. Needs exec-level ROI story.",
        referralPotential: "high",
      },
      emailThreads: [
        {
          id: "et3",
          subject: "Renewal timeline question",
          date: formatDay(-1),
          preview: "Quick question — when does our renewal kick in? Want to align budget planning...",
          direction: "inbound",
        },
      ],
    },
    {
      id: "stackforge",
      name: "StackForge",
      healthScore: 78,
      engagementScore: 82,
      adoptionScore: 84,
      adoptionDetail: "84% of 90 licensed seats active · strong CI integration usage",
      supportHealthScore: 88,
      supportDetail: "1 open ticket · sentiment positive",
      renewalRiskScore: 22,
      renewalDetail: "214 days to renewal · trend: stable",
      useCase: "Security-focused review automation for fintech compliance",
      product: "CodeRabbit Pro + SOC2 compliance pack",
      contacts: [
        {
          id: "c6",
          name: "David Okonkwo",
          persona: "Engineering Leader",
          role: "Director of Engineering",
          email: "david.okonkwo@stackforge.com",
        },
        {
          id: "c7",
          name: "Amy Liu",
          persona: "Developer Advocate",
          role: "Senior DevRel Engineer",
          email: "amy.liu@stackforge.com",
        },
      ],
      risks: [
        "Recent acquisition may trigger vendor consolidation review in 6 months",
      ],
      whitespace: [
        {
          id: "w4",
          team: "Infrastructure",
          productArea: "Terraform/IaC review rules",
          estimatedValue: "$35K ARR",
          notes: "David asked about IaC support in last QBR",
        },
        {
          id: "w5",
          team: "Compliance",
          productArea: "Audit trail exports",
          estimatedValue: "$22K ARR",
          notes: "Compliance team not yet using product",
        },
      ],
      champion: {
        name: "Amy Liu",
        title: "Senior DevRel Engineer",
        notes:
          "Power user — runs internal lunch-and-learns. Offered to do a joint webinar.",
        referralPotential: "high",
      },
      emailThreads: [
        {
          id: "et4",
          subject: "Webinar co-marketing idea",
          date: formatDay(-3),
          preview: "Amy here — would CodeRabbit be open to a co-hosted webinar on AI code review best practices?",
          direction: "inbound",
        },
      ],
    },
    {
      id: "pixelwave",
      name: "PixelWave",
      healthScore: 88,
      engagementScore: 91,
      adoptionScore: 93,
      adoptionDetail: "93% of 35 licensed seats active · agency-wide rollout complete",
      supportHealthScore: 92,
      supportDetail: "0 open tickets · sentiment very positive",
      renewalRiskScore: 12,
      renewalDetail: "156 days to renewal · trend: expanding",
      useCase: "Agency-wide code quality standards across client projects",
      product: "CodeRabbit Team",
      contacts: [
        {
          id: "c8",
          name: "Rachel Kim",
          persona: "Engineering Leader",
          role: "Head of Engineering",
          email: "rachel@pixelwave.studio",
        },
      ],
      risks: [],
      whitespace: [
        {
          id: "w6",
          team: "New Business",
          productArea: "Multi-tenant agency dashboard",
          estimatedValue: "$52K ARR",
          notes: "Rachel wants per-client review metrics — upsell to Enterprise",
        },
      ],
      champion: {
        name: "Rachel Kim",
        title: "Head of Engineering",
        notes: "Strong advocate. Referred two agencies already. Case study candidate.",
        referralPotential: "high",
      },
      emailThreads: [],
    },
    {
      id: "datapulse",
      name: "DataPulse Analytics",
      healthScore: 48,
      engagementScore: 35,
      adoptionScore: 18,
      adoptionDetail: "18% of 55 licensed seats active · 0 data science logins in 21 days",
      supportHealthScore: 42,
      supportDetail: "5 open tickets · negative sentiment on 3",
      renewalRiskScore: 74,
      renewalDetail: "142 days to renewal · trend: declining sharply",
      useCase: "ML pipeline code review for data science team",
      product: "CodeRabbit Pro",
      contacts: [
        {
          id: "c9",
          name: "Tom Bradley",
          persona: "Platform Engineer",
          role: "Lead ML Platform Engineer",
          email: "tom.bradley@datapulse.io",
        },
        {
          id: "c10",
          name: "Lisa Park",
          persona: "Engineering Leader",
          role: "VP of Data Engineering",
          email: "lisa.park@datapulse.io",
        },
      ],
      risks: [
        "Zero logins from data science team in 21 days",
        "Tom on PTO for 2 weeks — no backup admin configured",
        "Evaluating open-source alternatives (CodeRabbit vs. self-hosted LLM)",
      ],
      whitespace: [
        {
          id: "w7",
          team: "Data Science",
          productArea: "Notebook + Python review rules",
          estimatedValue: "$40K ARR",
          notes: "Original use case — never fully rolled out",
        },
      ],
      champion: {
        name: "Tom Bradley",
        title: "Lead ML Platform Engineer",
        notes: "Was enthusiastic at kickoff but overwhelmed with platform migration. Needs re-engagement.",
        referralPotential: "low",
      },
      emailThreads: [
        {
          id: "et5",
          subject: "Need help with onboarding data science repos",
          date: formatDay(-5),
          preview: "Sorry for the radio silence — we've been heads-down on the Spark migration...",
          direction: "inbound",
        },
      ],
    },
    {
      id: "cloudnest",
      name: "CloudNest Systems",
      healthScore: 72,
      engagementScore: 68,
      adoptionScore: 71,
      adoptionDetail: "71% of 62 licensed seats active · DevOps team primary users",
      supportHealthScore: 76,
      supportDetail: "3 open tickets · sentiment neutral-positive",
      renewalRiskScore: 38,
      renewalDetail: "103 days to renewal · trend: stable (GitLab migration watch)",
      useCase: "Multi-cloud infrastructure review for DevOps teams",
      product: "CodeRabbit Pro",
      contacts: [
        {
          id: "c11",
          name: "Kevin Walsh",
          persona: "Platform Engineer",
          role: "Principal DevOps Engineer",
          email: "kevin.walsh@cloudnest.com",
        },
      ],
      risks: ["GitLab migration in progress — may disrupt GitHub integration"],
      whitespace: [
        {
          id: "w8",
          team: "SRE",
          productArea: "Incident postmortem review automation",
          estimatedValue: "$30K ARR",
          notes: "Kevin mentioned this in passing — follow up",
        },
      ],
      champion: {
        name: "Kevin Walsh",
        title: "Principal DevOps Engineer",
        notes: "Solid technical champion. Responsive on Slack.",
        referralPotential: "medium",
      },
      emailThreads: [],
    },
    {
      id: "veridian-labs",
      name: "Veridian Labs",
      healthScore: 91,
      engagementScore: 87,
      adoptionScore: 89,
      adoptionDetail: "89% of 22 licensed seats active · team growing 12→30 engineers",
      supportHealthScore: 90,
      supportDetail: "0 open tickets · champion posts actively on social",
      renewalRiskScore: 18,
      renewalDetail: "189 days to renewal · trend: expansion likely",
      useCase: "Startup velocity — ship fast with AI-assisted review",
      product: "CodeRabbit Team",
      contacts: [
        {
          id: "c12",
          name: "Nina Patel",
          persona: "Founding Engineer",
          role: "Co-founder & CTO",
          email: "nina@veridianlabs.com",
        },
      ],
      risks: [],
      whitespace: [
        {
          id: "w9",
          team: "Engineering (all)",
          productArea: "Upgrade to Pro for advanced security rules",
          estimatedValue: "$15K ARR",
          notes: "Growing team — natural upgrade path",
        },
      ],
      champion: {
        name: "Nina Patel",
        title: "Co-founder & CTO",
        notes: "Active power user. Posts about CodeRabbit on Twitter occasionally.",
        referralPotential: "high",
      },
      emailThreads: [],
    },
  ],

  meetings: [
    {
      id: "m1",
      title: "Acme Corp — Emergency Check-in",
      time: formatDate(0, 9, 0),
      attendees: ["Sarah Chen", "Marcus Webb", "You"],
      accountId: "acme-corp",
      type: "check-in",
    },
    {
      id: "m2",
      title: "StackForge QBR",
      time: formatDate(0, 11, 0),
      attendees: ["David Okonkwo", "Amy Liu", "You"],
      accountId: "stackforge",
      type: "QBR",
    },
    {
      id: "m3",
      title: "Nimbus.io Renewal Discussion",
      time: formatDate(0, 14, 0),
      attendees: ["Jake Morrison", "Elena Vasquez", "You"],
      accountId: "nimbus-io",
      type: "check-in",
    },
    {
      id: "m4",
      title: "CS Team Standup",
      time: formatDate(0, 10, 0),
      attendees: ["CS Team"],
      type: "internal",
    },
    {
      id: "m5",
      title: "DataPulse — Re-engagement Planning",
      time: formatDate(0, 16, 30),
      attendees: ["Lisa Park", "You"],
      accountId: "datapulse",
      type: "check-in",
    },
  ],

  emails: [
    {
      id: "e1",
      from: "sarah.chen@acmecorp.com",
      subject: "Re: CodeRabbit usage review — need to talk",
      preview:
        "Hi — our team is pausing new repo onboarding until we finish the internal eval. Can we schedule time this week?",
      body: "Hi,\n\nOur team is pausing new repo onboarding until we finish the internal build-vs-buy evaluation for AI code review tools. Marcus is leading the eval and I wanted to give you a heads up before our call today.\n\nCan we use today's check-in to understand what flexibility you have on pricing if we reduce seat count temporarily?\n\nBest,\nSarah",
      accountId: "acme-corp",
      priority: 1,
      aiDraft:
        "Hi Sarah,\n\nThank you for the heads up — I appreciate the transparency. I'd love to use today's check-in to walk through options that keep your team supported during the evaluation period.\n\nI've prepared a few flexible approaches including a reduced-seat bridge plan and a success roadmap tied to your mobile team rollout. Looking forward to connecting at 9am.\n\nBest,\n[Your name]",
      status: "needs_reply",
    },
    {
      id: "e2",
      from: "jake@nimbus.io",
      subject: "Renewal timeline question",
      preview:
        "Quick question — when does our renewal kick in? Want to align budget planning with our finance team.",
      body: "Hey,\n\nQuick question — when does our renewal kick in? We're doing Q3 budget planning and finance wants to know if CodeRabbit is a lock or up for review.\n\nAlso heard someone internally is looking at Graphite — any thoughts on how you compare for a team our size?\n\nThanks,\nJake",
      accountId: "nimbus-io",
      priority: 2,
      aiDraft:
        "Hi Jake,\n\nGreat question — your renewal date is September 15, and I'd love to get ahead of the budget conversation rather than leave it to the last minute.\n\nI've put together a quick ROI snapshot showing review time saved across your 3 connected repos (with room to grow as we expand to the frontend team). Happy to walk through a Graphite comparison on our call today at 2pm — I think you'll find our CI integration and learning rules are a strong fit for your workflow.\n\nBest,\n[Your name]",
      status: "needs_reply",
    },
    {
      id: "e3",
      from: "tom.bradley@datapulse.io",
      subject: "Need help with onboarding data science repos",
      preview:
        "Sorry for the radio silence — we've been heads-down on the Spark migration. Can you help us get the DS repos connected?",
      body: "Hi,\n\nSorry for the radio silence — we've been heads-down on the Spark migration and I know our CodeRabbit usage has dropped off.\n\nLisa wants to restart the data science rollout next month. Can you send over a lightweight onboarding plan? We have 8 Jupyter repos that need review rules configured.\n\nThanks,\nTom",
      accountId: "datapulse",
      priority: 3,
      aiDraft:
        "Hi Tom,\n\nNo worries at all — migrations take priority. I actually have a tailored onboarding plan for Jupyter/Python repos that we've used with similar data teams.\n\nI'll bring it to our planning session with Lisa at 4:30pm today. It covers repo connection, Python-specific review rules, and a 2-week activation checklist so the data science team sees value quickly.\n\nTalk soon,\n[Your name]",
      status: "needs_reply",
    },
    {
      id: "e4",
      from: "amy.liu@stackforge.com",
      subject: "Webinar co-marketing idea",
      preview:
        "Would CodeRabbit be open to a co-hosted webinar on AI code review best practices?",
      body: "Hi!\n\nWould CodeRabbit be open to a co-hosted webinar on AI code review best practices? I've been running internal workshops and think our fintech compliance angle could resonate with your audience.\n\nLet me know if marketing would be interested — happy to loop in our team.\n\nCheers,\nAmy",
      accountId: "stackforge",
      priority: 4,
      aiDraft:
        "Hi Amy,\n\nThis is a fantastic idea — I'd love to explore it. Your fintech compliance angle is exactly the kind of story our marketing team looks for.\n\nLet me connect you with our marketing lead this week and we can also discuss it during tomorrow's QBR. Really appreciate you championing CodeRabbit internally!\n\nBest,\n[Your name]",
      status: "needs_reply",
    },
    {
      id: "e5",
      from: "priya.nair@acmecorp.com",
      subject: "EU data residency requirements",
      preview:
        "Following up on the security questionnaire — we need confirmation on EU data residency for GitHub Enterprise Cloud EU.",
      body: "Hi,\n\nFollowing up on the security questionnaire from last month. Our legal team needs written confirmation on EU data residency for GitHub Enterprise Cloud EU repos.\n\nCan you provide documentation on where review data is processed and stored?\n\nRegards,\nPriya Nair\nDirector of AppSec",
      accountId: "acme-corp",
      priority: 5,
      aiDraft:
        "Hi Priya,\n\nThank you for following up. I've attached our data processing documentation and EU residency FAQ, which covers GitHub Enterprise Cloud EU specifically.\n\nHappy to set up a brief call with our security team if your legal team has additional questions. I'll also cover this on today's Acme check-in.\n\nBest regards,\n[Your name]",
      status: "needs_reply",
    },
  ],

  gongCalls: [
    {
      id: "g1",
      accountId: "acme-corp",
      title: "Acme — Build vs Buy Discussion",
      date: formatDay(-3),
      callType: "at_risk",
      sentiment: "negative",
      riskSignals: [
        "Customer mentioned evaluating internal LLM-based review tool",
        "VP Engineering asked about contract exit clauses",
        "Champion (Marcus) said 'hard to justify cost right now'",
      ],
      expansionSignals: [],
      suggestedActionPlan:
        "1. Schedule exec alignment call with Sarah (VP Eng) within 48 hours.\n2. Prepare ROI deck showing review time saved vs. internal build cost.\n3. Offer 90-day bridge plan with reduced seats to maintain relationship.\n4. Loop in Solutions Engineer for custom mobile team demo.",
    },
    {
      id: "g2",
      accountId: "nimbus-io",
      title: "Nimbus — Budget Planning Sync",
      date: formatDay(-2),
      callType: "at_risk",
      sentiment: "negative",
      riskSignals: [
        "CTO mentioned 'tightening tooling spend' for H2",
        "Internal Graphite demo referenced by Engineering Manager",
        "Only 25% of licensed seats actively used",
      ],
      expansionSignals: [],
      suggestedActionPlan:
        "1. Build seat utilization report showing active vs. licensed users.\n2. Create expansion plan for frontend team to increase ROI narrative.\n3. Prepare competitive comparison doc (CodeRabbit vs. Graphite).\n4. Propose quarterly business review ahead of September renewal.",
    },
    {
      id: "g3",
      accountId: "stackforge",
      title: "StackForge — QBR Prep Call",
      date: formatDay(-7),
      callType: "general",
      sentiment: "positive",
      riskSignals: [],
      expansionSignals: [],
      suggestedActionPlan:
        "1. Confirm QBR agenda with David — focus on IaC expansion.\n2. Follow up on Amy's webinar co-marketing proposal.\n3. Share acquisition-ready vendor stability brief.",
    },
    {
      id: "g4",
      accountId: "datapulse",
      title: "DataPulse — Platform Migration Update",
      date: formatDay(-5),
      callType: "at_risk",
      sentiment: "neutral",
      riskSignals: [
        "Lead engineer mentioned open-source alternative evaluation",
        "No data science team logins in 3 weeks",
      ],
      expansionSignals: [],
      suggestedActionPlan:
        "1. Deliver Jupyter/Python onboarding plan at today's planning session.\n2. Offer hands-on workshop for data science team (week of next month).\n3. Share case study from similar ML platform customer.",
    },
    {
      id: "g5",
      accountId: "pixelwave",
      title: "PixelWave — Enterprise Tier Discovery",
      date: formatDay(-4),
      callType: "expansion",
      sentiment: "expansion_opportunity",
      riskSignals: [],
      expansionSignals: [
        "Head of Eng asked about multi-tenant agency dashboard for per-client metrics",
        "Budget approved for tooling expansion in H2 agency growth plan",
        "Rachel mentioned needing 3x current seat count by Q4",
      ],
      suggestedActionPlan:
        "1. Send Enterprise tier feature matrix + per-client analytics demo within 5 business days.\n2. Draft expansion proposal: Team → Enterprise upgrade (~$52K incremental ARR).\n3. Schedule joint call with Rachel + finance to align on multi-tenant requirements.\n4. CSM to share internal usage data showing ROI for case study pitch.",
      aeInvolvement:
        "Loop in AE (Jordan Park) for pricing/proposal and contract amendment. CSM leads discovery; AE owns commercial terms and Enterprise SKU negotiation.",
    },
    {
      id: "g6",
      accountId: "veridian-labs",
      title: "Veridian — Team Growth & Pro Upgrade",
      date: formatDay(-1),
      callType: "expansion",
      sentiment: "expansion_opportunity",
      riskSignals: [],
      expansionSignals: [
        "CTO said team scaling from 12 to 30 engineers by end of quarter",
        "Asked about Pro tier advanced security rules for SOC2 prep",
        "Nina: 'We outgrew Team — what's the upgrade path?'",
      ],
      suggestedActionPlan:
        "1. Prepare Team → Pro migration guide with security rules walkthrough.\n2. Model seat expansion: 22 → 35 licenses with annual prepay discount.\n3. Offer 30-day Pro trial for security rules evaluation before commit.\n4. CSM to coordinate onboarding session for new hires joining in Q3.",
      aeInvolvement:
        "Loop in AE (Sam Rivera) to quote Pro upgrade + additional seats (~$15K ARR). CSM validates use case fit; AE handles contract upgrade and prepay options.",
    },
    {
      id: "g7",
      accountId: "stackforge",
      title: "StackForge — IaC & Compliance Expansion",
      date: formatDay(-2),
      callType: "expansion",
      sentiment: "expansion_opportunity",
      riskSignals: [],
      expansionSignals: [
        "Director of Eng asked about Terraform/IaC review rules in QBR prep",
        "Compliance team wants audit trail exports — not yet on current plan",
        "David: 'Infrastructure and compliance are our next two rollouts'",
      ],
      suggestedActionPlan:
        "1. Schedule technical demo of IaC review rules for infrastructure team.\n2. Share compliance pack documentation + audit export samples.\n3. Build joint business case: IaC ($35K) + compliance module ($22K) expansion.\n4. CSM to identify champions in Infra and Compliance teams for pilot repos.",
      aeInvolvement:
        "Loop in AE (Jordan Park) for multi-product expansion quote (~$57K combined ARR). CSM owns pilot success criteria; AE leads proposal and procurement with David (economic buyer).",
    },
  ],

  tasks: [
    {
      id: "t1",
      title: "Prepare Acme Corp ROI deck for exec call",
      accountId: "acme-corp",
      owner: "You",
      deadline: formatDay(1),
      milestoneTag: "Renewal",
      column: "in_progress",
    },
    {
      id: "t2",
      title: "Send EU data residency docs to Priya Nair",
      accountId: "acme-corp",
      owner: "You",
      deadline: formatDay(0),
      milestoneTag: "Security",
      column: "todo",
    },
    {
      id: "t3",
      title: "Build Nimbus seat utilization report",
      accountId: "nimbus-io",
      owner: "You",
      deadline: formatDay(2),
      milestoneTag: "Renewal",
      column: "todo",
    },
    {
      id: "t4",
      title: "StackForge QBR deck final review",
      accountId: "stackforge",
      owner: "You",
      deadline: formatDay(0),
      milestoneTag: "QBR",
      column: "in_progress",
    },
    {
      id: "t5",
      title: "Connect Amy Liu with marketing for webinar",
      accountId: "stackforge",
      owner: "You",
      deadline: formatDay(3),
      milestoneTag: "Expansion",
      column: "todo",
    },
    {
      id: "t6",
      title: "DataPulse Jupyter onboarding plan",
      accountId: "datapulse",
      owner: "You",
      deadline: formatDay(0),
      milestoneTag: "Onboarding",
      column: "in_progress",
    },
    {
      id: "t7",
      title: "PixelWave Enterprise upsell proposal",
      accountId: "pixelwave",
      owner: "You",
      deadline: formatDay(7),
      milestoneTag: "Expansion",
      column: "todo",
    },
    {
      id: "t8",
      title: "CloudNest GitLab migration impact assessment",
      accountId: "cloudnest",
      owner: "You",
      deadline: formatDay(5),
      milestoneTag: "Technical",
      column: "todo",
    },
    {
      id: "t9",
      title: "Veridian Labs Pro upgrade conversation",
      accountId: "veridian-labs",
      owner: "You",
      deadline: formatDay(10),
      milestoneTag: "Expansion",
      column: "todo",
    },
    {
      id: "t10",
      title: "Weekly CS team account review notes",
      accountId: "acme-corp",
      owner: "You",
      deadline: formatDay(-1),
      milestoneTag: "Internal",
      column: "done",
    },
    {
      id: "t11",
      title: "Send StackForge security questionnaire responses",
      accountId: "stackforge",
      owner: "You",
      deadline: formatDay(-3),
      milestoneTag: "Security",
      column: "done",
    },
    {
      id: "t12",
      title: "Nimbus competitive comparison doc (Graphite)",
      accountId: "nimbus-io",
      owner: "You",
      deadline: formatDay(1),
      milestoneTag: "Renewal",
      column: "todo",
    },
  ],
};

export const seedTaskIds = seedData.tasks.map((t) => t.id);
