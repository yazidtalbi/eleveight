import type { Article, CaseStudy } from './models';

export const caseStudies: CaseStudy[] = [
  {
    "slug": "s4hana-global-rollout",
    "client": "Swiss industrial group (unnamed)",
    "title": "One S/4HANA platform across 35 countries",
    "intro": "A publicly documented SAP programme consolidated two ERP environments across a global industrial group. The organisation is not named and is not an Eleveight client.",
    "card": {
      "title": "35 countries, one S/4HANA platform",
      "subtitle": "Industrial transformation",
      "artwork": "industries",
      "media": "case-s4hana-global-rollout"
    },
    "sector": "Industry",
    "writtenBy": [
      {
        "name": "Zine Megzari",
        "role": "Co-founder"
      }
    ],
    "scope": "A two-stage S/4HANA rollout across 35 countries and more than 140 sales and production sites",
    "media": "case-s4hana-global-rollout",
    "body": {
      "challenge": "After around 20 years of SAP use, two separate ERP environments had grown alongside one another and become increasingly difficult to manage. The group wanted simpler structures, optimised processes and a shared, future-proof system. The published account does not identify the organisation, and it is not an Eleveight client.",
      "solution": "The programme team dropped its planned Swiss pilot after a risk review. Finance teams in 27 countries and part of the Swiss logistics business moved first. The remaining operations then moved in a full cutover across 20 countries and all remaining business units. The programme handled about 1 million materials, 2.7 million bills of materials and 23,000 production orders, with key users from multiple countries involved in testing and process alignment.",
      "results": "The published case reports no major disruption at go-live and limited early support needs. Operations now run on one ERP with consistent data and processes across regions. The team estimated that skipping the pilot shortened the timeline by about a year. The report publishes no budget, user count or quantified benefits, so the estimate should be read as the programme team’s account rather than general proof that a big-bang approach is faster."
    },
    "metrics": [
      {
        "value": "35",
        "label": "Countries on one S/4HANA platform",
        "status": "approved"
      },
      {
        "value": "140+",
        "label": "Sales and production sites",
        "status": "approved"
      },
      {
        "value": "~1 year",
        "label": "Estimated time saved by skipping the pilot",
        "status": "approved"
      }
    ],
    "services": [
      "solutions"
    ],
    "capabilities": [
      "business-applications",
      "change-transformation"
    ],
    "status": "approved"
  },
  {
    "slug": "servicenow-deployments",
    "client": "Four unnamed organisations",
    "title": "Four ServiceNow deployments",
    "intro": "Four customer examples from ServiceNow’s Q3 2026 results release, described by organisation type. None is an Eleveight client, and the reported figures have not been independently audited.",
    "card": {
      "title": "Four ServiceNow deployments",
      "subtitle": "Business applications",
      "artwork": "capabilities",
      "media": "case-servicenow-deployments"
    },
    "sector": "Enterprise software",
    "writtenBy": [
      {
        "name": "Zine Megzari",
        "role": "Co-founder"
      }
    ],
    "scope": "Four deployments spanning managed IT, employee services, sports fan support and marketing operations",
    "media": "case-servicenow-deployments",
    "body": {
      "challenge": "The four examples address different service operations: a managed IT provider wanted to resolve more issues at first contact; a professional services firm replaced its employee portal; a national football league consolidated fan support; and a global marketing group sought one governed service platform across independent agencies. These are vendor-reported examples, not Eleveight client projects.",
      "solution": "The managed services provider introduced ServiceNow CRM and service management for technology providers together with AI agents. The professional services firm deployed an employee service platform in six weeks. A national football league consolidated seven digital channels into one CRM. A marketing holding company brought four service desks onto one platform spanning more than 70 agencies, 10,000 employees and 40 countries while preserving agency independence.",
      "results": "The managed services provider reported 73% first-contact resolution, a 63% reduction in time to resolution and more than 14,500 estimated engineer hours returned to customer-facing work. The professional services firm reported a 60% reduction in median request-submission time and a 97% resolution rate. The league reported 89% first-contact resolution and caseloads down by more than 50%. The marketing group described its consolidated global footprint. ServiceNow’s release provides no common baselines, audit or time frame, and definitions differ, so the metrics are not directly comparable."
    },
    "metrics": [
      {
        "value": "73%",
        "label": "Reported first-contact resolution at a managed IT provider",
        "status": "approved"
      },
      {
        "value": "60%",
        "label": "Reported reduction in employee request submission time",
        "status": "approved"
      },
      {
        "value": "89%",
        "label": "Reported first-contact fan inquiry resolution",
        "status": "approved"
      }
    ],
    "services": [
      "solutions"
    ],
    "capabilities": [
      "business-applications",
      "data-ai"
    ],
    "status": "approved"
  }
];

export const articles: Article[] = [
  {
    "slug": "ai-agents-production",
    "title": "AI agents: adoption outpaces autonomy",
    "excerpt": "AI agents have moved beyond pilots, but production use does not yet mean high autonomy. Survey findings point to growing adoption alongside limited workflow coverage and continuing concerns about security, integration and reliability.",
    "topic": "data-ai",
    "date": "2026-12-09",
    "media": "insight-ai-agents-production",
    "takeaways": [
      "Track the share of eligible workflows automated, not just the number of agents deployed.",
      "Set human checkpoints and ownership before expanding agent permissions.",
      "Measure cost and quality per completed task."
    ],
    "body": [
      {
        "type": "heading",
        "text": "Production is becoming common"
      },
      {
        "type": "paragraph",
        "text": "Zapier’s 2026 survey of more than 500 enterprise leaders found 88% of organisations use or test AI agents, up from 72% in 2025. The share reporting agents in production rose from 40% to 71%, while those still testing fell from 32% to 17%."
      },
      {
        "type": "heading",
        "text": "Adoption is not the same as autonomy"
      },
      {
        "type": "paragraph",
        "text": "CrewAI’s survey of 500 senior executives found that enterprises had automated about 31% of their workflows on average. Respondents cited security, integration and reliability as continuing concerns. The surveys cover different groups, so their figures should be read separately."
      },
      {
        "type": "heading",
        "text": "Measure completed work"
      },
      {
        "type": "paragraph",
        "text": "Gartner has forecast that more than 40% of agentic AI projects could be cancelled by the end of 2027 because of cost, unclear value or inadequate controls. For 2027 planning, the article recommends measuring workflows automated and items completed without human intervention, alongside cost per completed task. It also recommends explicit human checkpoints and treating security and integration as part of the business case."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "ai-and-hiring",
    "title": "AI on both sides of hiring",
    "excerpt": "Employers are using AI to screen and manage applications while candidates use it to prepare them. The article compares survey findings and considers what this means for fairness, trust and skills assessment.",
    "topic": "change-transformation",
    "date": "2026-12-10",
    "media": "insight-hiring-interview",
    "takeaways": [
      "Use AI transparently and keep a human accountable for hiring decisions.",
      "Assess candidates through structured evidence of their skills.",
      "Check hiring tools for false negatives and bias."
    ],
    "body": [
      {
        "type": "heading",
        "text": "Employers and candidates both use AI"
      },
      {
        "type": "paragraph",
        "text": "A Resume Genius 2026 survey found 87% of hiring managers use AI in at least one hiring step, most often screening resumes. HireVue reported that 71% of candidates use AI to write resumes. The surveys use different populations and methods, so these figures are directional rather than directly comparable."
      },
      {
        "type": "heading",
        "text": "Trust and fairness remain open questions"
      },
      {
        "type": "paragraph",
        "text": "In the Resume Genius survey, 82% of hiring managers said they were concerned about candidate AI use. A separate survey found 47% of US hiring managers believed AI may have filtered out candidates. Other candidate surveys show both support for AI screening and a preference for human review."
      },
      {
        "type": "heading",
        "text": "Move evaluation toward evidence"
      },
      {
        "type": "paragraph",
        "text": "The article recommends structured work samples, short trials and live problem-solving to assess skills. It also calls for a person to remain accountable for rejection decisions, clear disclosure when AI is used and measurement of false negatives. Employment is a high-risk area under the EU AI Act, with the article noting the application date stated in its source material."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "core-banking-modernisation",
    "title": "Core banking priorities for 2027",
    "excerpt": "Core modernisation leads financial institutions’ 2027 technology priorities, while phased migrations and parallel operation are gaining ground as ways to manage operational risk.",
    "topic": "architecture-strategy",
    "date": "2026-12-09",
    "media": "insight-team-meeting",
    "takeaways": [
      "Map dependencies before choosing a migration route.",
      "Plan parallel operation and rollback for each migration wave.",
      "Staff the programme with people who know both legacy and target systems."
    ],
    "body": [
      {
        "type": "heading",
        "text": "Modernisation leads the 2027 agenda"
      },
      {
        "type": "paragraph",
        "text": "In a survey of 300 financial services decision-makers across the UK, Germany, Singapore and the Philippines, Mambu found 57% named core modernisation as the priority most requiring action or investment in 2027. Control over banking technology and data, AI automation and real-time payments each followed within five percentage points."
      },
      {
        "type": "heading",
        "text": "Large one-step replacements are losing credibility"
      },
      {
        "type": "paragraph",
        "text": "The article points to Deutsche Bank’s plan to reduce 15 core systems to two platforms, with testing followed by phased product migration and parallel operation. Full replacement, composable modules and point solutions each carry different trade-offs between speed and change risk."
      },
      {
        "type": "heading",
        "text": "Sequence by operational risk"
      },
      {
        "type": "paragraph",
        "text": "The article recommends mapping products, channels and interfaces, choosing a route by domain, and preparing rollback before each migration wave. It also notes that evidence and contexts vary by institution; the survey is a signal of priorities, not a universal migration plan."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "digital-transformation-2027",
    "title": "Digital transformation in 2027",
    "excerpt": "Recent surveys point to a widening gap between enterprise transformation mandates and organisations’ readiness, funding and ability to capture value.",
    "topic": "change-transformation",
    "date": "2026-12-09",
    "media": "insight-digital-transformation-2027",
    "takeaways": [
      "Connect AI spend to business outcomes and track costs.",
      "Fund training and adoption as part of delivery.",
      "Set transformation plans against the organisation’s actual readiness."
    ],
    "body": [
      {
        "type": "heading",
        "text": "The mandate arrives before readiness"
      },
      {
        "type": "paragraph",
        "text": "PwC surveyed 705 senior technology leaders in 22 EMEA countries. Thirty-eight percent expected to lead an enterprise-wide transformation within 18 months, while 5% said their organisation was ready to deliver it. Only 25% said they could actively forecast and optimise AI costs, and 6% linked AI spend directly to business value."
      },
      {
        "type": "heading",
        "text": "Budgets are shifting more than growing"
      },
      {
        "type": "paragraph",
        "text": "In Accenture’s survey of 300 large-company technology leaders, the expected share of IT budgets for core operations fell from 48% to 41% over two years, while innovation and AI rose from 28% to 39%. Gartner projected average IT budget growth of 3.7% for 2027. These are separate surveys with different samples."
      },
      {
        "type": "heading",
        "text": "Value depends on execution"
      },
      {
        "type": "paragraph",
        "text": "Kearney’s study found 29% of companies consistently achieved intended transformation value, while 55% cited resistance to change as a top challenge. The article highlights business ownership, workforce adoption, data quality and cost visibility as conditions that need to be addressed alongside technology choices."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "dynamics-365-agent-billing",
    "title": "Budgeting for Dynamics 365 agents",
    "excerpt": "As Dynamics 365 agents shift toward usage-based billing, IT and finance teams need to estimate consumption by process, manage pooled credits and set controls for autonomous work.",
    "topic": "business-applications",
    "date": "2026-12-09",
    "media": "insight-dynamics-365-agent-billing",
    "takeaways": [
      "Estimate consumption by process using a pilot.",
      "Monitor pooled usage and set budget alerts.",
      "Decide which actions agents may take without review."
    ],
    "body": [
      {
        "type": "heading",
        "text": "From licences to consumption"
      },
      {
        "type": "paragraph",
        "text": "Microsoft’s Dynamics 365 Premium plans include 1,000 Copilot Credits per user each month, pooled at tenant level. Additional credits can be purchased. Pooling can support uneven use, but a high-volume automation can also consume the shared allowance."
      },
      {
        "type": "heading",
        "text": "Agent actions carry different costs"
      },
      {
        "type": "paragraph",
        "text": "Microsoft’s published base rates in the report range from one credit for a classic answer to five for an agent action and ten for grounding on tenant data. The Sales Development Agent moved to usage-based billing through Copilot Credits on December 1, 2026. These rates make process design and monitoring part of the budget decision."
      },
      {
        "type": "heading",
        "text": "Build a usage budget"
      },
      {
        "type": "paragraph",
        "text": "The article recommends inventorying agents, estimating consumption with a process pilot, tracking credit use each month and agreeing on additional-credit terms before renewal. It also recommends using governance controls to decide which agents can act autonomously."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "eu-ai-act-omnibus",
    "title": "The EU AI Act after the Digital Omnibus",
    "excerpt": "The Digital Omnibus changes selected AI Act deadlines and obligations. This guide summarises the reported changes and lays out a system-by-system scope check.",
    "topic": "cybersecurity-risk",
    "date": "2026-12-10",
    "media": "insight-eu-ai-act-omnibus",
    "takeaways": [
      "Inventory AI systems by use and deployment context.",
      "Keep track of transparency duties that were not deferred.",
      "Validate legal obligations against the regulation and qualified counsel."
    ],
    "body": [
      {
        "type": "heading",
        "text": "Selected high-risk deadlines moved"
      },
      {
        "type": "paragraph",
        "text": "The article describes Regulation (EU) 2026/1744 as moving the application date for stand-alone high-risk systems from August 2, 2026 to December 2, 2027. High-risk AI embedded in regulated products is listed for August 2, 2028. The change does not rewrite the entire AI Act."
      },
      {
        "type": "heading",
        "text": "Transparency duties largely remain"
      },
      {
        "type": "paragraph",
        "text": "The report states that most Article 50 transparency obligations applied from August 2, 2026. It also notes a watermarking deadline of December 2, 2026 for generative systems placed on the market before August 2, 2026."
      },
      {
        "type": "heading",
        "text": "Review systems one by one"
      },
      {
        "type": "paragraph",
        "text": "The article proposes checking whether a system generates synthetic content, falls within an Annex III area such as employment or credit, or is embedded in a regulated product. This is an editorial reading of the published changes, not legal advice; organisations should verify requirements against the regulation and their own systems."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "morocco-digital-talent",
    "title": "Morocco’s digital talent pipeline",
    "excerpt": "Morocco has announced plans to expand its digital graduate pipeline. The article compares published targets with enrolment and training figures, and explains why their definitions matter.",
    "topic": "change-transformation",
    "date": "2026-12-10",
    "media": "insight-morocco-digital-talent",
    "takeaways": [
      "Compare like-for-like measures when reading talent pipeline figures.",
      "Plan for different supply conditions across junior and senior roles.",
      "Invest in training, career development and retention."
    ],
    "body": [
      {
        "type": "heading",
        "text": "Targets and measures use different definitions"
      },
      {
        "type": "paragraph",
        "text": "The Digital Morocco strategy set a target of 22,500 digital graduates a year by 2027, from about 8,000. Other published figures include estimates of around 13,000 digital talents trained each year and 22,649 students enrolled in digital programmes during 2024–25. Graduate counts, training participants and enrolments are different measures."
      },
      {
        "type": "heading",
        "text": "Capacity is expanding"
      },
      {
        "type": "paragraph",
        "text": "The report cites new university budget posts and digital programmes, as well as a government statement that annual graduates had reached the 22,500 target. It distinguishes these reported milestones from the longer-term goal and notes that some figures in public discussion use broader definitions of “digital talent.”"
      },
      {
        "type": "heading",
        "text": "Demand still shapes the market"
      },
      {
        "type": "paragraph",
        "text": "The article expects a stronger pipeline of junior profiles while senior, AI and cloud specialists remain harder to find. For employers, it recommends looking at training and conversion programmes, offering clear career paths and considering diaspora and international talent alongside local recruitment."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "palantir-platform-releases-2026",
    "title": "Palantir’s 2026 platform releases",
    "excerpt": "Palantir’s 2026 releases open more ways to work with the Ontology, including SQL and MCP, while expanding data, model and developer tooling. The article distinguishes generally available features from beta and experimental releases.",
    "topic": "data-ai",
    "date": "2026-12-09",
    "media": "insight-palantir-platform-releases-2026",
    "takeaways": [
      "Check each feature’s availability and maturity before planning around it.",
      "Define agent identity and permissions before exposing data.",
      "Set evaluation and token budgets for production workflows."
    ],
    "body": [
      {
        "type": "heading",
        "text": "More ways into the Ontology"
      },
      {
        "type": "paragraph",
        "text": "Palantir’s 2026 announcements include generally available Ontology SQL and user-scoped Ontology MCP servers, alongside other features at beta or experimental status. SQL and MCP provide different interfaces to operational objects while relying on the platform’s permissions."
      },
      {
        "type": "heading",
        "text": "Data and model tooling is expanding"
      },
      {
        "type": "paragraph",
        "text": "The report describes Iceberg table support, faster pipelines, model choice and tools for monitoring token use. Palantir also announced lower streaming ingest compute costs for a migration path. Availability varies by feature, enrolment and region."
      },
      {
        "type": "heading",
        "text": "Governance matters as agents gain access"
      },
      {
        "type": "paragraph",
        "text": "The article highlights object timelines, audit tools and evaluation metrics as ways to monitor agent activity and cost. It recommends testing read-only access first, defining agent identity and permissions, and setting evaluation and token budgets. These are vendor announcements, not independent product tests."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "sap-ecc-maintenance-2027",
    "title": "Four paths through the SAP ECC deadline",
    "excerpt": "SAP’s published ECC maintenance date remains December 31, 2027. This guide reviews the installed base, what changes after the deadline and the options organisations can evaluate.",
    "topic": "business-applications",
    "date": "2026-12-09",
    "media": "insight-container-port",
    "takeaways": [
      "Confirm your system’s maintenance status and eligibility.",
      "Compare migration and support routes against your own landscape.",
      "Back-plan decisions, contracts and staffing before the deadline."
    ],
    "body": [
      {
        "type": "heading",
        "text": "The deadline is unchanged"
      },
      {
        "type": "paragraph",
        "text": "The article states that mainstream maintenance for SAP Business Suite 7, including ECC 6.0, ends on December 31, 2027, with optional extended maintenance through December 31, 2030. It cites Gartner estimates that around 14,000 of roughly 35,000 ECC customers had licensed S/4HANA by the end of 2024."
      },
      {
        "type": "heading",
        "text": "The date changes support, not system operation"
      },
      {
        "type": "paragraph",
        "text": "ECC does not stop working on January 1, 2028. The change affects the maintenance and support available and shifts more operational, security and compliance responsibility to the customer. Extended maintenance does not add new features and has eligibility conditions."
      },
      {
        "type": "heading",
        "text": "Evaluate the available routes"
      },
      {
        "type": "paragraph",
        "text": "The report discusses migration approaches and SAP’s time-bound transition option for some large, complex customers, alongside extended or customer-specific maintenance. It recommends inventorying custom code, interfaces and data, choosing a migration trajectory, reviewing contract conditions and staffing the programme early. The right option depends on the individual landscape."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "sap-s4hana-rollouts-2026",
    "title": "SAP S/4HANA rollouts in 2026",
    "excerpt": "ASUG’s 2026 survey of 194 members finds more S/4HANA projects going live on time, while business changes, complexity and scope remain common sources of delay.",
    "topic": "business-applications",
    "date": "2026-12-10",
    "media": "insight-sap-s4hana-rollouts-2026",
    "takeaways": [
      "Put business ownership and scope governance in place early.",
      "Choose a migration route based on redesign needs and risk.",
      "Treat delivery team availability as a major cost and schedule factor."
    ],
    "body": [
      {
        "type": "heading",
        "text": "More projects land on time, but delays remain"
      },
      {
        "type": "paragraph",
        "text": "In ASUG’s 2026 survey, 61% said they went live on time, up from 56% in 2025, while 36% of organisations experienced delays. Among delayed projects, respondents most often cited business changes (55%), complexity (45%) and scope creep (42%). The survey covered 194 members and is a small North American user-group sample."
      },
      {
        "type": "heading",
        "text": "Migration approaches involve trade-offs"
      },
      {
        "type": "paragraph",
        "text": "Respondents reported average durations of 15.8 months for brownfield and 20.2 months for greenfield projects. The article cautions that the four-month difference is not a universal verdict: greenfield supports process redesign, while brownfield can offer speed and continuity while retaining existing technical debt."
      },
      {
        "type": "heading",
        "text": "People and planning drive outcomes"
      },
      {
        "type": "paragraph",
        "text": "Partners and systems integrators represented the largest budget share in the survey. The report recommends assigning business owners, controlling scope changes, securing experienced delivery partners early and planning the AI roadmap before go-live. The survey summary does not give an overall project overrun rate."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "sap-consultant-careers-ecc-2027",
    "title": "SAP careers and the ECC 2027 deadline",
    "excerpt": "This field guide reviews the SAP skills in demand as ECC customers plan their move to S/4HANA, with indicative hiring timelines, role profiles and compensation data.",
    "topic": "business-applications",
    "date": "2026-12-10",
    "media": "insight-sap-consultant-careers-ecc-2027",
    "takeaways": [
      "Specialist roles require a combination of platform and delivery experience.",
      "Treat vacancy and compensation figures as market indicators, not guarantees.",
      "Plan recruitment around long lead times for senior profiles."
    ],
    "body": [
      {
        "type": "heading",
        "text": "Demand is concentrated in experienced profiles"
      },
      {
        "type": "paragraph",
        "text": "The article describes continued demand for S/4HANA programme managers, solution architects, senior functional consultants and specialists in FI/CO, SD, MM, EWM, SAP Basis and integration. It notes that roles requiring full lifecycle delivery, cloud architecture and BTP experience are especially difficult to fill."
      },
      {
        "type": "heading",
        "text": "Hiring timelines and rates vary"
      },
      {
        "type": "paragraph",
        "text": "Recruiter and vacancy data cited in the report suggests specialised senior SAP roles can take more than 90 days to fill. Compensation figures are indicative and vary by market, contract type and source; the article notes limitations in the available salary data."
      },
      {
        "type": "heading",
        "text": "Build a career around delivery experience"
      },
      {
        "type": "paragraph",
        "text": "The guide highlights project exposure, cloud and data skills, and combinations such as S/4HANA with BTP or integration. Employers are advised to plan hiring early, while consultants should assess opportunities based on the experience and skills they will build."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "sap-q3-2026-cloud",
    "title": "SAP passes €10 billion as cloud grows",
    "excerpt": "SAP’s Q3 2026 results show cloud growth and a record quarterly revenue total. The article looks at the role AI is playing in customer migrations and what the figures may mean for ECC users.",
    "topic": "business-applications",
    "date": "2026-12-09",
    "media": "insight-sap-q3-2026-cloud",
    "takeaways": [
      "Read backlog and revenue growth alongside margin and guidance.",
      "Assess the migration case against the organisation’s own landscape.",
      "Plan delivery capacity before the ECC deadline concentrates demand."
    ],
    "body": [
      {
        "type": "heading",
        "text": "Cloud growth carries the quarter"
      },
      {
        "type": "paragraph",
        "text": "SAP reported a current cloud backlog of €24.1 billion, up 28%, cloud revenue growth of 26% and Cloud ERP Suite revenue growth of 29%. Quarterly revenue exceeded €10 billion for the first time, while operating profit grew 18% to more than €3 billion."
      },
      {
        "type": "heading",
        "text": "AI is part of the migration conversation"
      },
      {
        "type": "paragraph",
        "text": "The report cites coverage of SAP’s earnings call stating that 90% of its 50 largest deals included AI and Business Data Cloud. SAP’s CEO said AI was becoming a factor in decisions to move to RISE and GROW. These are vendor-reported commercial signals."
      },
      {
        "type": "heading",
        "text": "Growth comes with trade-offs"
      },
      {
        "type": "paragraph",
        "text": "Cloud gross margin was 74.3%, down from 75.1% a year earlier, and SAP guided to slower cloud growth. For ECC customers, the article recommends choosing a migration trajectory, treating extended maintenance as a budgeted fallback and staffing programmes early."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "servicenow-q3-2026-ai",
    "title": "ServiceNow Q3 2026: AI and governance",
    "excerpt": "ServiceNow reported rising AI bookings and production consumption in Q3 2026. The analysis weighs those growth signals against profitability, delivery costs and the platform’s expanding governance tools.",
    "topic": "data-ai",
    "date": "2026-12-10",
    "media": "insight-servicenow-q3-2026-ai",
    "takeaways": [
      "Separate bookings targets from recognised revenue.",
      "Ask how vendor tools govern agent access and actions.",
      "Include delivery costs and controls in AI programme plans."
    ],
    "body": [
      {
        "type": "heading",
        "text": "AI bookings are growing quickly"
      },
      {
        "type": "paragraph",
        "text": "ServiceNow reported Q3 subscription revenue of $3.988 billion, up 21%, and raised its 2026 AI annual contract value target to $1.7 billion. Management reported AI net-new ACV growth of 65% year on year and agentic AI consumption in production up more than 13 times year to date."
      },
      {
        "type": "heading",
        "text": "Growth needs context"
      },
      {
        "type": "paragraph",
        "text": "The article distinguishes ACV bookings and vendor targets from recognised revenue. It also notes GAAP net income fell to $277 million from $502 million a year earlier and that delivery investment affects subscription margins."
      },
      {
        "type": "heading",
        "text": "Governance is becoming part of the platform"
      },
      {
        "type": "paragraph",
        "text": "ServiceNow announced an expanded control tower and an AI Passport intended to record what agents may access. The article’s reading is that governance, identity and permissions are central to deploying agents at scale. Reported figures and product claims come from the company and its earnings materials."
      }
    ],
    "kind": "article",
    "status": "approved"
  },
  {
    "slug": "talent-shortage-ai-skills-2026",
    "title": "The AI skills shortage in 2026",
    "excerpt": "ManpowerGroup’s 2026 survey reports that 72% of employers have difficulty filling roles and names AI skills as the hardest to find for the first time.",
    "topic": "data-ai",
    "date": "2026-12-10",
    "media": "insight-talent-shortage-ai-skills-2026",
    "takeaways": [
      "Use local and role-specific data when planning recruitment.",
      "Consider upskilling alongside external hiring.",
      "Treat employer-reported shortage figures as indicators, not a direct count of vacancies."
    ],
    "body": [
      {
        "type": "heading",
        "text": "AI skills top the list"
      },
      {
        "type": "paragraph",
        "text": "ManpowerGroup’s 2026 Talent Shortage Survey covered 39,063 employers in 41 countries. Seventy-two percent reported difficulty filling roles. AI model and application development was named by 20% as a difficult skill to find, followed by AI literacy and engineering at 19% each."
      },
      {
        "type": "heading",
        "text": "Hiring conditions differ by market"
      },
      {
        "type": "paragraph",
        "text": "The report describes substantial differences between countries and sectors. It also cites Experis data on hiring intentions and the continued use of multiple approaches, including upskilling. A global average can conceal very different local conditions."
      },
      {
        "type": "heading",
        "text": "Read “shortage” carefully"
      },
      {
        "type": "paragraph",
        "text": "The findings are employer-reported perceptions. Difficulty filling a role can reflect scarcity, but also compensation, recruitment speed or role design. The article notes that AI can increase demand for specialist skills even as some employers experiment with automation."
      }
    ],
    "kind": "article",
    "status": "approved"
  }
];
