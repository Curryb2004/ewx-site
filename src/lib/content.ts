// Source of truth for firm content — derived from the EWX Master Service
// Catalogue (v1.0) and EWX Service Expansion Research. Internal maturity tags
// (Current/Emerging/Build-out) are used to order emphasis but are not surfaced
// verbatim to site visitors.

export type Vertical = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  scope: string;
  summary: string;
  anchorServices: {
    name: string;
    delivers: string;
    buyer: string;
    revenue: string;
  }[];
  fullCatalogue: string[];
};

export const verticals: Vertical[] = [
  {
    slug: "environment-sustainability",
    number: "01",
    name: "Environment & Sustainability",
    shortName: "Environment & Sustainability",
    scope: "ESG strategy, BRSR/GRI reporting, carbon, climate risk, circular economy, LCA",
    summary:
      "The full disclosure-to-decarbonisation arc, anchored by mandatory, annually-renewing reporting obligations — the firm's most defensible recurring practice.",
    anchorServices: [
      {
        name: "ESG Strategy",
        delivers: "Board-level ESG ambition, materiality and integration into business strategy.",
        buyer: "Listed companies, PSUs",
        revenue: "Project",
      },
      {
        name: "BRSR & BRSR Core Reporting",
        delivers: "SEBI-mandated disclosure with reasonable-assurance readiness and value-chain data.",
        buyer: "Top 1,000 listed companies",
        revenue: "Recurring",
      },
      {
        name: "GRI / Integrated / Sustainability Reporting",
        delivers: "Investor-grade reporting beyond the statutory minimum across global frameworks.",
        buyer: "Corporates, PSUs",
        revenue: "Recurring",
      },
      {
        name: "Carbon Accounting & GHG Inventories",
        delivers: "Scope 1–3 inventories built to GHG Protocol, audit- and assurance-ready.",
        buyer: "Manufacturing, FMCG",
        revenue: "Recurring",
      },
      {
        name: "Net Zero Roadmaps",
        delivers: "Costed, operationally grounded decarbonisation pathways with interim targets.",
        buyer: "Energy-intensive industry",
        revenue: "Project",
      },
      {
        name: "Climate Risk Assessment (TCFD / IFRS S2)",
        delivers: "Physical and transition risk analysis aligned to emerging disclosure standards.",
        buyer: "Financial services, industry",
        revenue: "Recurring",
      },
    ],
    fullCatalogue: [
      "ESG Strategy", "BRSR Reporting", "GRI Reporting", "Integrated Reporting",
      "Sustainability Reporting", "Carbon Accounting", "GHG Inventories", "Net Zero Roadmaps",
      "Climate Risk Assessment", "TCFD / IFRS S2 Advisory", "Circular Economy Strategy",
      "Waste Management", "Plastic Neutrality / EPR", "Biodiversity Assessments",
      "Life Cycle Assessment (LCA)", "Water Stewardship", "Sustainable Supply Chains",
      "Sustainable Procurement", "Environmental Due Diligence", "Materiality Assessment",
      "ESG Ratings Improvement (DJSI/CSA, MSCI)", "Decarbonisation Roadmaps",
    ],
  },
  {
    slug: "csr-social-impact",
    number: "02",
    name: "CSR & Social Impact",
    shortName: "CSR & Social Impact",
    scope: "CSR lifecycle, NGO ecosystem, impact assessment, SSE advisory",
    summary:
      "EWX's founding practice and primary relationship anchor — the full CSR lifecycle delivered as recurring, PMO-style engagements that seed cross-sell into every other vertical.",
    anchorServices: [
      {
        name: "CSR Strategy & Annual Action Plans",
        delivers: "Schedule VII-aligned strategy and the statutory Annual Action Plan.",
        buyer: "CSR Heads, Boards",
        revenue: "Recurring",
      },
      {
        name: "CSR Impact Assessment",
        delivers: "Mandatory independent assessment with SROI, Theory of Change and SDG mapping.",
        buyer: "Companies with ₹10 Cr+ obligation",
        revenue: "Recurring",
      },
      {
        name: "NGO Due Diligence & Ecosystem Building",
        delivers: "CSR-1 vetting and absorptive-capacity building of regional partners.",
        buyer: "Multi-state corporates",
        revenue: "Recurring",
      },
      {
        name: "CSR PMO / Programme Management",
        delivers: "Outsourced programme office covering plan–deploy–monitor–report.",
        buyer: "Large CSR spenders",
        revenue: "Retainer",
      },
      {
        name: "Social Stock Exchange (SSE) Advisory",
        delivers: "NPO registration, ZCZP instruments, readiness and disclosure.",
        buyer: "NPOs, FPOs",
        revenue: "Project + retainer",
      },
    ],
    fullCatalogue: [
      "CSR Strategy", "Annual Action Plans", "Programme Design & Implementation",
      "Monitoring & Evaluation (M&E)", "Impact Assessment (SROI)", "NGO Due Diligence",
      "NGO Capacity Building", "CSR PMO / Managed CSR", "SSE Onboarding & Listing",
      "ZCZP Fundraising Advisory", "Social Due Diligence", "Board & Committee Reporting",
      "CSR-1 / CSR-2 Filing Support", "Employee Volunteering Programmes",
      "Community Engagement", "Resource Mobilisation & Proposals",
    ],
  },
  {
    slug: "energy-advisory",
    number: "03",
    name: "Energy Advisory",
    shortName: "Energy Advisory",
    scope: "Energy audits, ISO 50001, renewables, utility & equipment optimisation",
    summary:
      "A high-cross-sell engineering practice. An energy audit is the lowest-friction front door into the industrial client base, opening pathways into electrical safety, ISO 50001 and carbon accounting.",
    anchorServices: [
      {
        name: "Detailed Energy Audits",
        delivers: "BEE-aligned audits quantifying efficiency gains with a costed savings roadmap.",
        buyer: "Manufacturing, PSUs",
        revenue: "Project + repeat",
      },
      {
        name: "ISO 50001 Implementation",
        delivers: "Certifiable energy-management system with monitoring and review cycles.",
        buyer: "Industrial sites",
        revenue: "Project + surveillance",
      },
      {
        name: "Renewable Energy & Rooftop Solar Advisory",
        delivers: "Feasibility, ROI analysis and procurement support for on-site generation.",
        buyer: "Factories, campuses",
        revenue: "Project",
      },
      {
        name: "Equipment Efficiency Audits",
        delivers: "HVAC, compressed air, steam, boiler and chiller performance optimisation.",
        buyer: "Process industry",
        revenue: "Project + repeat",
      },
      {
        name: "Energy Monitoring Dashboards",
        delivers: "Real-time energy MIS for continuous performance tracking.",
        buyer: "Multi-site operators",
        revenue: "Recurring",
      },
    ],
    fullCatalogue: [
      "Detailed Energy Audits", "Walk-through Energy Audits", "ISO 50001 Implementation",
      "Energy Performance Benchmarking", "Utility Cost Optimisation", "Renewable Energy Feasibility",
      "Rooftop Solar Advisory", "Solar ROI Analysis", "Battery Energy Storage Assessment",
      "Power Quality Analysis", "Demand Side Management", "Load Optimisation",
      "Electrical Efficiency Studies", "HVAC Optimisation", "Compressed Air System Audits",
      "Steam System Audits", "Boiler Efficiency Studies", "Chiller Performance Optimisation",
      "Lighting Optimisation", "Energy Monitoring Dashboards",
    ],
  },
  {
    slug: "water-management",
    number: "04",
    name: "Water Management",
    shortName: "Water Management",
    scope: "Water audits, balance studies, STP/ETP, ZLD, water stewardship",
    summary:
      "A focused environmental engineering practice with strong pull from water-intensive industry and from the water-stewardship line of ESG and BRSR disclosure.",
    anchorServices: [
      {
        name: "Water Audits & Balance Studies",
        delivers: "Source-to-discharge accounting identifying loss, reuse and efficiency potential.",
        buyer: "Process industry",
        revenue: "Project + repeat",
      },
      {
        name: "STP & ETP Performance Assessment",
        delivers: "Treatment-plant performance review and optimisation against consent norms.",
        buyer: "Manufacturing, real estate",
        revenue: "Project + annual",
      },
      {
        name: "Zero Liquid Discharge (ZLD) Advisory",
        delivers: "Feasibility and roadmap toward ZLD for high-discharge operations.",
        buyer: "Heavy industry",
        revenue: "Project",
      },
      {
        name: "Water Risk & Stewardship Strategy",
        delivers: "Basin-level water-risk assessment feeding ESG disclosure and resilience.",
        buyer: "Listed industrials",
        revenue: "Recurring",
      },
    ],
    fullCatalogue: [
      "Water Audits", "Water Balance Studies", "Water Footprinting", "Water Efficiency Assessments",
      "Rainwater Harvesting Advisory", "Wastewater Treatment Optimisation",
      "STP & ETP Performance Assessment", "Zero Liquid Discharge (ZLD)", "Industrial Water Reuse",
      "Water Risk Assessment", "Water Stewardship Strategy",
    ],
  },
  {
    slug: "fire-life-safety",
    number: "05",
    name: "Fire & Life Safety",
    shortName: "Fire & Life Safety",
    scope: "Fire risk assessment, audits, NBC compliance, emergency planning",
    summary:
      "A statutory-demand safety practice. Fire risk assessments and audits are recurring obligations for industrial, warehouse and high-rise occupancies.",
    anchorServices: [
      {
        name: "Fire Risk Assessment & Safety Audits",
        delivers: "Statutory fire-risk evaluation against NBC and state fire rules.",
        buyer: "Plant & facility heads",
        revenue: "Recurring",
      },
      {
        name: "Fire Protection System Assessment",
        delivers: "Review of detection, suppression and hydrant systems for adequacy.",
        buyer: "Industrial, commercial",
        revenue: "Project + repeat",
      },
      {
        name: "Emergency Response & Evacuation Planning",
        delivers: "Documented, tested response and evacuation plans with drills.",
        buyer: "All occupancies",
        revenue: "Project + drills",
      },
      {
        name: "Process & Industrial Fire Safety",
        delivers: "Fire-load analysis and process-safety review for hazardous operations.",
        buyer: "Process industry",
        revenue: "Project",
      },
    ],
    fullCatalogue: [
      "Fire Risk Assessment", "Fire Safety Audits", "Fire Protection System Assessment",
      "Emergency Response Planning", "Fire Evacuation Planning", "Fire Load Analysis",
      "Mock Drills", "Fire Compliance Reviews", "NBC Compliance", "Industrial Fire Safety",
      "High-Rise Fire Safety", "Warehouse Fire Risk", "Process Safety Reviews",
    ],
  },
  {
    slug: "electrical-safety-engineering",
    number: "06",
    name: "Electrical Safety & Engineering",
    shortName: "Electrical Safety & Engineering",
    scope: "Electrical safety audits, thermography, arc-flash, asset health",
    summary:
      "A technical engineering practice that follows directly from energy and fire audits, addressing a major industrial liability exposure on annual and preventive-maintenance cycles.",
    anchorServices: [
      {
        name: "Electrical Safety Audits",
        delivers: "Load, earthing, insulation and protection review against IS/IE rules.",
        buyer: "Plant heads",
        revenue: "Recurring",
      },
      {
        name: "Thermographic Surveys",
        delivers: "Infrared scanning to detect hotspots and impending failures.",
        buyer: "Industrial, commercial",
        revenue: "Project + repeat",
      },
      {
        name: "Arc Flash Risk Assessment",
        delivers: "Incident-energy analysis, labelling and PPE-category determination.",
        buyer: "Heavy industry",
        revenue: "Project",
      },
      {
        name: "Asset Health & Preventive Maintenance",
        delivers: "Transformer and distribution-system health assessment and PM planning.",
        buyer: "Asset-heavy operators",
        revenue: "Recurring",
      },
    ],
    fullCatalogue: [
      "Electrical Safety Audits", "Electrical System Health Assessment", "Earthing & Grounding Studies",
      "Thermographic Surveys", "Electrical Hazard Assessment", "Arc Flash Risk Assessment",
      "Electrical Compliance Audits", "Transformer Health Assessment", "Distribution System Reviews",
      "Preventive Maintenance Planning",
    ],
  },
  {
    slug: "occupational-health-safety",
    number: "07",
    name: "Occupational Health & Safety",
    shortName: "Occupational Health & Safety",
    scope: "ISO 45001, HSE audits, HIRA, process & contractor safety",
    summary:
      "A comprehensive EHS practice spanning management systems, audits and behavioural safety. ISO 45001 and HSE audits create certification-cycle recurrence.",
    anchorServices: [
      {
        name: "ISO 45001 Implementation",
        delivers: "Certifiable OH&S management system with surveillance support.",
        buyer: "Manufacturing, mining",
        revenue: "Project + surveillance",
      },
      {
        name: "HSE Audits & Workplace Safety Assessments",
        delivers: "Independent identification of unsafe conditions and system gaps.",
        buyer: "Plant heads",
        revenue: "Recurring",
      },
      {
        name: "HIRA & Job Safety Analysis",
        delivers: "Structured hazard identification and task-level risk assessment.",
        buyer: "Operations teams",
        revenue: "Project + repeat",
      },
      {
        name: "Process & Contractor Safety Management",
        delivers: "PSM frameworks and contractor-safety control for high-risk sites.",
        buyer: "Heavy industry",
        revenue: "Recurring",
      },
      {
        name: "Safety Culture Transformation",
        delivers: "Behaviour-based safety and leadership programmes for sustained change.",
        buyer: "Multi-site manufacturers",
        revenue: "Project (multi-month)",
      },
    ],
    fullCatalogue: [
      "EHS Management Systems", "ISO 45001 Implementation", "HSE Audits",
      "Workplace Safety Assessments", "Industrial Hygiene", "HIRA", "Job Safety Analysis (JSA)",
      "Behaviour Based Safety", "Incident Investigation", "Root Cause Analysis",
      "Permit to Work Systems", "Contractor Safety Management", "Process Safety Management",
      "Machine Safety Assessments", "Chemical Safety", "Confined Space Safety",
      "Working at Height Assessments", "Safety Culture Transformation",
    ],
  },
  {
    slug: "hr-governance-compliance",
    number: "08",
    name: "HR, Governance & Compliance",
    shortName: "HR, Governance & Compliance",
    scope: "POSH, DEI, HR policy, labour-law & governance advisory",
    summary:
      "A people-and-governance practice that converts statutory obligations into both compliance and reportable BRSR social-pillar metrics.",
    anchorServices: [
      {
        name: "POSH Compliance & Committee Setup",
        delivers: "IC constitution, policy, training and statutory POSH compliance.",
        buyer: "HR Heads",
        revenue: "Recurring",
      },
      {
        name: "DEI Strategy",
        delivers: "Diversity outcomes that also feed BRSR social-pillar disclosure.",
        buyer: "HR, Sustainability",
        revenue: "Project + annual",
      },
      {
        name: "HR Policy & Code of Conduct",
        delivers: "Employee handbook, code, and whistleblower-policy development.",
        buyer: "Mid-cap corporates",
        revenue: "Project + refresh",
      },
      {
        name: "Labour-Law & HR Compliance Audits",
        delivers: "Independent audit of labour-code obligations and HR controls.",
        buyer: "Compliance Officers",
        revenue: "Recurring",
      },
      {
        name: "Internal Compliance Audit (cross-obligation)",
        delivers: "Live register across CSR, ESG, labour and environmental obligations.",
        buyer: "Compliance Officers",
        revenue: "Recurring",
      },
    ],
    fullCatalogue: [
      "POSH Compliance", "POSH Committee Setup", "POSH Training", "HR Policy Development",
      "Employee Handbook", "Code of Conduct", "Whistleblower Policy",
      "Diversity, Equity & Inclusion (DEI)", "Employee Wellbeing", "Learning & Development",
      "Leadership Development", "Competency Mapping", "Performance Management Systems",
      "Employee Engagement", "HR Compliance Audits", "Labour Law Compliance",
      "Workforce Planning", "Succession Planning", "Governance Frameworks",
      "Regulatory Reporting Support",
    ],
  },
  {
    slug: "business-excellence-certification",
    number: "09",
    name: "Business Excellence & Certification",
    shortName: "Business Excellence & Certification",
    scope: "Lean/Six Sigma, ERM, BCP, ISO & ESG-rating certification readiness",
    summary:
      "A horizontal practice spanning operational excellence, enterprise risk and the certification readiness layer that sits across every other vertical.",
    anchorServices: [
      {
        name: "Lean / Six Sigma & Operational Excellence",
        delivers: "Process-efficiency programmes reducing waste and cycle time.",
        buyer: "Manufacturing, services",
        revenue: "Project",
      },
      {
        name: "Enterprise Risk Management (ERM)",
        delivers: "Risk framework, register and governance integration.",
        buyer: "Boards, CROs",
        revenue: "Recurring",
      },
      {
        name: "Business Continuity & Crisis Management",
        delivers: "BCP/ISO 22301 planning and tested crisis-response capability.",
        buyer: "Mid-large corporates",
        revenue: "Project + refresh",
      },
      {
        name: "SOP Development & Process Documentation",
        delivers: "Standardised, audit-ready operating procedures.",
        buyer: "Operations teams",
        revenue: "Project",
      },
      {
        name: "Digital Transformation & AI Readiness",
        delivers: "Digital-maturity and AI-readiness assessment and roadmap.",
        buyer: "Leadership teams",
        revenue: "Project",
      },
    ],
    fullCatalogue: [
      "Lean Management", "Six Sigma", "Operational Excellence", "Business Process Reengineering",
      "SOP Development", "Process Documentation", "Quality Management Systems", "Internal Audits",
      "Enterprise Risk Management", "Governance Frameworks", "Business Continuity Planning",
      "Crisis Management", "Change Management", "Digital Transformation",
      "AI Readiness Assessments", "ISO 9001", "ISO 14001", "ISO 45001", "ISO 50001",
      "ISO 27001", "ISO 22301", "SA8000", "FSC / PEFC", "ISCC", "RSPO", "Sedex / SMETA",
      "EcoVadis", "CDP", "B Corp", "LEED / IGBC / EDGE", "GreenPro",
    ],
  },
];

export type Persona = {
  role: string;
  challenge: string;
  whyItExists: string;
  impact: string;
  solution: string;
};

export const personas: Persona[] = [
  {
    role: "Sustainability Head",
    challenge:
      "Producing BRSR / BRSR Core data that can survive reasonable assurance — including value-chain data the company doesn't control.",
    whyItExists:
      "Disclosure scope widens yearly and assurance is reasonable, not limited; data sits across plants, HR and suppliers with no single owner.",
    impact:
      "Failed or qualified assurance, exclusion from ESG indices, harder access to ESG-linked finance.",
    solution:
      "BRSR Core readiness diagnostics, carbon accounting, data-governance design, value-chain data collection, pre-assurance review.",
  },
  {
    role: "CSR Head",
    challenge: "Deploying the full budget into credible projects and proving outcomes, not just spend.",
    whyItExists:
      "Thin pipeline of high-absorption CSR-1 partners, weak baselines, and partners under-investing in M&E.",
    impact: "Funds parked in Unspent CSR Accounts, board and audit scrutiny.",
    solution: "CSR PMO, NGO due diligence and pipeline building, baseline studies, M&E dashboards, independent impact assessment.",
  },
  {
    role: "Compliance Officer",
    challenge: "Keeping a widening, penalised set of obligations continuously met across entities.",
    whyItExists: "Regulations multiply and tighten faster than in-house teams scale.",
    impact: "Monetary penalties, officer-level liability, reputational damage.",
    solution: "Internal compliance audits, regulatory-reporting support, policy drafting, a live compliance-risk register.",
  },
  {
    role: "HR Head",
    challenge: "Turning people obligations into both compliance and reportable BRSR social metrics.",
    whyItExists: "Social-pillar disclosure expectations rise while HR is measured on engagement and retention.",
    impact: "Compliance gaps, weak social-metric disclosure, attrition costs.",
    solution: "POSH compliance and IC support, DEI strategy, engagement measurement, code-of-conduct programmes.",
  },
  {
    role: "Plant Head",
    challenge: "Running a demonstrably safe, environmentally compliant site while contractor and process risk sits with them personally.",
    whyItExists: "Manufacturing carries high HSE exposure; contractor workforces are large and variable.",
    impact: "Injuries, regulatory action, production stoppage, personal liability.",
    solution: "Safety audits, ISO 45001 implementation, contractor-safety systems, incident investigation, HSE training.",
  },
];

export type Industry = {
  slug: string;
  name: string;
  description: string;
  relevantVerticals: string[];
};

export const industries: Industry[] = [
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing & Industrial",
    description:
      "Process and discrete manufacturers carry the heaviest overlap of energy, water, safety and emissions obligations — and the largest cross-sell surface across the full EWX practice architecture.",
    relevantVerticals: ["Energy Advisory", "Water Management", "Occupational Health & Safety", "Electrical Safety & Engineering", "Environment & Sustainability"],
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    description:
      "Climate risk, transition exposure and ESG-linked financing pull banks, NBFCs and asset managers toward disclosure-grade sustainability and governance practice.",
    relevantVerticals: ["Environment & Sustainability", "HR, Governance & Compliance", "Business Excellence & Certification"],
  },
  {
    slug: "fmcg-consumer",
    name: "FMCG & Consumer",
    description:
      "Value-chain ESG data, packaging and plastic-neutrality obligations, and CSR programmes at scale define the sustainability agenda for consumer-facing companies.",
    relevantVerticals: ["Environment & Sustainability", "CSR & Social Impact", "Water Management"],
  },
  {
    slug: "energy-metals",
    name: "Energy, Metals & Mining",
    description:
      "Energy-intensive, multi-state operators with significant community footprints — the natural home for decarbonisation roadmaps, ISO 45001 and large-scale CSR programme management.",
    relevantVerticals: ["Energy Advisory", "CSR & Social Impact", "Occupational Health & Safety", "Environment & Sustainability"],
  },
  {
    slug: "real-estate-infrastructure",
    name: "Real Estate & Infrastructure",
    description:
      "Fire and life safety, STP/ETP performance and green-building certification pathways sit at the centre of the compliance calendar for developers and facility operators.",
    relevantVerticals: ["Fire & Life Safety", "Water Management", "Business Excellence & Certification"],
  },
  {
    slug: "public-sector-psus",
    name: "Public Sector & PSUs",
    description:
      "PSUs face the same disclosure and safety mandates as listed private companies, alongside distinct governance and CSR-deployment scrutiny that rewards a delivery-grade advisory partner.",
    relevantVerticals: ["CSR & Social Impact", "Environment & Sustainability", "Occupational Health & Safety"],
  },
];

export type CaseStudy = {
  slug: string;
  industry: string;
  title: string;
  challenge: string;
  approach: string[];
  outcome: string[];
  verticals: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-state-metals-csr-pipeline",
    industry: "Metals & Mining",
    title: "Turning an unspent CSR balance into a governed, deployable pipeline",
    challenge:
      "A multi-state metals manufacturer was meeting its statutory CSR obligation in full each year, yet a material share of the budget was still moving into the Unspent CSR Account — not from unwillingness to spend, but because the pipeline of credible, CSR-1-registered implementation partners couldn't absorb funds within the financial year.",
    approach: [
      "Built a multi-year Annual Action Plan mapping budget to a deployable project pipeline across operating states.",
      "Ran CSR-1 due diligence and capacity-building across the regional NGO ecosystem to raise absorptive capacity.",
      "Stood up baseline-to-endline monitoring dashboards giving the CSR Committee a single live view of deployment.",
      "Designed fund-release governance and ongoing-project classification to keep multi-year projects compliant.",
    ],
    outcome: [
      "A ready-to-deploy partner pipeline replacing ad-hoc project selection.",
      "A single live dashboard replacing fragmented, plant-level utilisation records.",
      "A governance framework the board could rely on for unspent-fund treatment.",
    ],
    verticals: ["CSR & Social Impact", "Business Excellence & Certification"],
  },
  {
    slug: "listed-manufacturer-brsr-core",
    industry: "Diversified Manufacturing",
    title: "Building BRSR Core-ready data governance ahead of assurance expansion",
    challenge:
      "As SEBI's BRSR Core reasonable-assurance requirement widened toward the top 1,000 listed companies, a mid-cap industrial group needed value-chain emissions and social data it did not directly control — spread across plants, HR systems and suppliers with no single data owner.",
    approach: [
      "Ran a BRSR Core readiness diagnostic against the nine ESG attributes and assurance criteria.",
      "Built Scope 1–3 GHG inventories to GHG Protocol standard, structured for audit and assurance.",
      "Designed a data-governance model assigning clear ownership across plant, HR and procurement teams.",
      "Conducted a pre-assurance review to close gaps before the statutory assurance engagement.",
    ],
    outcome: [
      "Reasonable-assurance-ready disclosure on the first attempt.",
      "A repeatable annual data-collection cycle instead of a one-off scramble.",
      "A materiality-anchored ESG narrative usable in investor communication.",
    ],
    verticals: ["Environment & Sustainability"],
  },
  {
    slug: "industrial-site-safety-culture",
    industry: "Process Industry",
    title: "From compliance binder to a working safety management system",
    challenge:
      "A process-industry plant had documented safety procedures that existed largely on paper. Contractor risk, incident under-reporting and inconsistent hazard identification left the plant head personally exposed under evolving OH&S obligations.",
    approach: [
      "Implemented ISO 45001 with a certifiable management system and surveillance-cycle support.",
      "Ran structured HIRA and job safety analysis across high-risk operations.",
      "Built a contractor-safety management framework covering permit-to-work and induction.",
      "Delivered a multi-month behaviour-based safety programme for supervisors and crews.",
    ],
    outcome: [
      "ISO 45001 certification achieved and maintained through the surveillance cycle.",
      "A measurable reduction in near-miss under-reporting following the culture programme.",
      "A contractor-safety control framework now used as the site standard.",
    ],
    verticals: ["Occupational Health & Safety", "Electrical Safety & Engineering"],
  },
];

export type InsightArticle = {
  slug: string;
  category: string;
  title: string;
  dek: string;
  readTime: string;
  date: string;
};

export const insights: InsightArticle[] = [
  {
    slug: "brsr-core-assurance-timeline",
    category: "ESG Disclosure",
    title: "The BRSR Core assurance expansion, and what it means for the next 500 companies",
    dek: "SEBI's reasonable-assurance net widens from the top 500 to the top 1,000 listed companies in FY2026-27, with value-chain disclosure becoming material for the first time.",
    readTime: "7 min",
    date: "2026-05-12",
  },
  {
    slug: "csr-comply-or-suffer",
    category: "CSR & Governance",
    title: "From comply-or-explain to comply-or-suffer: reading the 2021 CSR amendments five years on",
    dek: "Penalties, mandatory unspent-fund transfers and independent impact assessment turned CSR from disclosure into a hard legal obligation. Most in-house teams are still catching up.",
    readTime: "6 min",
    date: "2026-04-02",
  },
  {
    slug: "unspent-csr-is-a-pipeline-problem",
    category: "CSR & Governance",
    title: "Unspent CSR accounts are usually a pipeline problem, not a willingness problem",
    dek: "A company can meet its 2% mandate in full and still park a material balance for ongoing projects. The binding constraint is almost always deployable partner capacity.",
    readTime: "5 min",
    date: "2026-03-18",
  },
  {
    slug: "iso-45001-surveillance-cycle",
    category: "EHS & Safety",
    title: "Why ISO 45001 surveillance audits are the most underrated recurring safety discipline",
    dek: "Certification is the easy part. The three-year surveillance cycle is where a management system either becomes real or quietly reverts to a binder.",
    readTime: "5 min",
    date: "2026-02-24",
  },
  {
    slug: "value-chain-esg-data-governance",
    category: "ESG Disclosure",
    title: "Value-chain ESG data has no natural owner inside most companies. Here's how to assign one.",
    dek: "As BRSR Core value-chain disclosure becomes material from FY2026-27, ESG data increasingly lives outside the company that has to report it.",
    readTime: "8 min",
    date: "2026-01-15",
  },
  {
    slug: "posh-dei-as-brsr-data",
    category: "HR & Social",
    title: "POSH and DEI aren't just compliance — they're BRSR social-pillar data",
    dek: "The lowest-complexity, highest-recurrence advisory lines also happen to feed directly into statutory disclosure. Few HR teams are set up to capture that overlap.",
    readTime: "4 min",
    date: "2025-12-10",
  },
];

export const firmStats = [
  { value: "9", label: "integrated practice verticals" },
  { value: "5", label: "statutory & near-mandated disclosure regimes covered" },
  { value: "1,000+", label: "listed companies in the BRSR Core assurance net by FY2026-27" },
];
