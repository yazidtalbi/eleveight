import type { Entry } from './models';

type Pair = [string, string];
const rows = (title: string, items: Pair[]) => ({ title, items: items.map(([title, text]) => ({ title, text })) });
const details = (title: string, layout: NonNullable<Entry['sections'][number]['layout']>, items: Pair[]) => ({
  ...rows(title, items),
  layout,
});

export const services: Entry[] = [
  {
    slug: 'staffing', label: 'Staffing Solutions', heading: 'Staffing Solutions',
    intro: 'Recruitment for key and leadership roles, and placement of permanent or contract experts who integrate smoothly into your teams.',
    media: 'staffing',
    sections: [
      details('', 'specialists', [
        ['Talent Matching', 'We identify professionals whose expertise and experience align with your business objectives. Our tailored approach combines technical assessment, cultural fit and an understanding of your organization’s needs. The result is stronger teams built for long-term success.'],
        ['Key Roles & Leadership', 'We specialize in identifying high-value talent for strategic, technical and leadership positions. Through targeted sourcing and in-depth market knowledge, we connect you with professionals who bring the right expertise and perspective. We support the recruitment process from initial engagement through successful integration.'],
        ['Flexible Talent Solutions', 'We provide tailored staffing solutions to meet your evolving business requirements. Whether you need permanent hires or contract professionals, we help you access the expertise required to achieve your objectives. Our approach combines flexibility, responsiveness and ongoing support to ensure lasting value.'],
      ]),
      details('Process', 'process', [
        ['Understand', 'We begin by understanding your business objectives, team dynamics and specific requirements. We define the key skills, experience and expertise needed for the role. Every search is tailored to your priorities and timeline.'],
        ['Source & Select', 'We identify qualified professionals through targeted sourcing and market expertise. Each profile is carefully assessed for technical skills, experience and cultural alignment. We present a shortlist of candidates who match your expectations.'],
        ['Integrate', 'We support the transition from candidate selection to successful onboarding. Our approach helps new team members adapt to your processes, culture and working environment. We aim to ensure a smooth and effective integration from day one.'],
        ['Follow Up', 'Our commitment continues beyond placement. We maintain regular communication with both your team and our consultants to monitor progress and address evolving needs. This ongoing support helps build strong collaborations and sustainable results.'],
      ]),
    ],
    cases: ['bollore-logistics', 'cepsa', 'gerdau'],
  },
  {
    slug: 'consulting', label: 'Consulting', heading: 'Plan your next move',
    intro: 'Discover expert guidance across our six areas of expertise. We help you make informed technology decisions, align your projects with business objectives and turn strategic priorities into measurable results.',
    media: 'consulting',
    sections: [
      details('Project Scope', 'scope', [
        ['Strategy & Roadmap', 'We assess your priorities, opportunities and risks, then build a roadmap to guide your next decisions.'],
        ['Architecture & Transformation', 'We assess technology options against your existing systems and constraints, then recommend solutions that can scale.'],
        ['Impact & Performance Tracking', 'We set performance indicators and report on progress, milestones and where to improve.'],
      ]),
      details('Specialist Expertise', 'specialists', [
        ['Leading a transformation?', 'Designed for business leaders and decision-makers preparing, managing or accelerating strategic transformation initiatives. We support organizations navigating complex challenges, evolving technology landscapes and changing business priorities.'],
        ['A roadmap you can act on', 'Strategic recommendations tailored to your business context and objectives. A structured roadmap outlining priorities, key milestones and actionable next steps. Practical guidance to turn strategic decisions into measurable outcomes.'],
      ]),
      details('Our Process', 'process', [
        ['Understand', 'We explore your business objectives, challenges and strategic priorities. We assess your existing environment, organizational culture and constraints. This provides a solid foundation for a tailored approach.'],
        ['Analyze & Recommend', 'We evaluate your current landscape, identify opportunities and assess potential solutions. Our recommendations balance business value, technical feasibility and long-term impact. We define clear priorities to support informed decision-making.'],
        ['Plan & Implement', 'We translate strategic recommendations into a structured, actionable roadmap. Key initiatives, milestones and responsibilities are defined to support effective execution. We help align stakeholders and maintain momentum throughout the transformation.'],
        ['Measure & Optimize', 'We monitor progress against agreed objectives and performance indicators. Regular reviews help identify gaps, manage risks and refine priorities. Our focus remains on sustainable improvements and measurable business value.'],
      ]),
    ],
  },
  {
    slug: 'solutions', label: 'Solutions', heading: 'Build Your Delivery Team',
    intro: 'From dedicated experts to fully managed projects, we provide the right delivery model to turn your business requirements into tangible results. Our teams combine technical expertise, collaborative ways of working and structured execution to move your projects forward.',
    media: 'delivery',
    sections: [
      details('Project Scope', 'scope', [
        ['Team-as-a-Service', 'Access skilled professionals tailored to your project requirements and business priorities. Our teams integrate seamlessly into your existing workflows and adapt as your needs evolve. Scale your delivery capacity while maintaining flexibility and control.'],
        ['Blended Teams', 'We bring your internal teams and our experts together around shared objectives. By combining complementary skills and fostering collaboration, we ensure effective knowledge sharing and alignment. Together, we build stronger teams and deliver lasting value.'],
        ['End-to-End Delivery', 'We manage the delivery lifecycle from initial scoping and planning through implementation and go-live. Clear responsibilities, defined milestones and structured governance keep projects aligned with expectations. Our focus is on reliable execution, quality and measurable outcomes.'],
      ]),
      details('Specialist Expertise', 'specialists', [
        ['Need help delivering a project?', 'Designed for organizations looking to strengthen their delivery capabilities, accelerate project execution or entrust an entire initiative to a dedicated team. We adapt our engagement model to your operational needs, project complexity and business objectives.'],
        ['A team dedicated to your project', 'A dedicated team with the right technical and functional expertise. A structured delivery framework with clear responsibilities, milestones and progress tracking. Continuous coordination to support quality, transparency and successful project delivery.'],
      ]),
      details('Our Process', 'process', [
        ['Understand', 'We define your project objectives, scope and delivery requirements. We align on priorities, timelines and expected outcomes. This creates a clear foundation for successful execution.'],
        ['Design & Assemble', 'We define the delivery model best suited to your needs, from dedicated teams to end-to-end project delivery. We bring together the right technical expertise and resources. Every team is structured around your objectives and ways of working.'],
        ['Deliver', 'We execute the project through a structured approach with clear responsibilities and milestones. Our teams work closely with your stakeholders to maintain alignment and ensure quality. Progress is monitored throughout each stage of delivery.'],
        ['Optimize & Support', 'We track outcomes, address challenges and identify opportunities for improvement. Knowledge sharing and continuous collaboration support long-term performance. We remain engaged to help ensure sustainable results beyond delivery.'],
      ]),
    ],
    cases: ['econocom'],
  },
];

export const capabilities: Entry[] = [
  {
    slug: 'change-transformation', label: 'Change & Transformation', heading: 'Leading change',
    intro: 'Our specialised consultants and the solutions they build with you help you manage and execute organisational change.',
    media: 'change-transformation',
    sections: [
      rows('Change programmes', [
        ['Measurement', 'We define clear performance indicators to track progress and assess the impact of each initiative. Regular reporting provides visibility into key milestones, outcomes and areas for improvement.'],
        ['Integrated Teams', 'We bring together experienced professionals who align with your project requirements, organizational culture and business objectives. Our flexible staffing approach strengthens your teams and supports successful programme delivery.'],
      ]),
      details('Specialist Expertise', 'specialists', [
        ['Project Managers', 'Experienced professionals who coordinate resources, manage timelines and ensure projects remain aligned with business objectives.'],
        ['Change & Transformation Consultants', 'Experts who support organizational change, stakeholder engagement and transformation initiatives to facilitate adoption and deliver sustainable results.'],
      ]),
      details('Project Scope', 'scope', [
        ['Digital Transformation Programmes', 'Supporting organizations in planning and executing digital transformation initiatives aligned with their strategic priorities.'],
        ['Project Management: From Planning to Delivery', 'Coordinating projects from initial planning through execution, with clear milestones, structured governance and continuous progress monitoring.'],
        ['Recruitment for Key Transformation Roles', 'Identifying and securing qualified professionals for critical transformation initiatives, from project managers to change management specialists.'],
      ]),
    ],
  },
  {
    slug: 'business-applications', label: 'Business Applications', heading: 'ERP and CRM',
    intro: 'We connect businesses with the people they need to roll out and support SAP, Microsoft Dynamics, Salesforce and ServiceNow.',
    media: 'business-applications',
    sections: [
      rows('How we support your rollout', [
        ['People Who Know Your Systems', 'We provide consultants with hands-on experience across leading ERP and CRM platforms. Our specialists work alongside your teams to align technology with business processes. From initial configuration to deployment, we help ensure a smooth and efficient rollout.'],
        ['Support Across Regions', 'We coordinate SAP team leads and local consultants to support multi-country deployments. Our approach ensures consistency across core processes while addressing local business requirements. We help organizations manage complex rollouts with clear coordination and shared delivery standards.'],
      ]),
      details('Specialist Expertise', 'specialists', [
        ['SAP Functional Consultants', 'Our consultants bring functional expertise across SAP modules, including SD, MM, WM, FICO and APO. They support process analysis, configuration and business requirements alignment. Their goal is to ensure that SAP solutions meet operational needs.'],
        ['Integration & Reporting Specialists', 'We help connect business applications and streamline data flows across systems. Our specialists support integration, reporting and business intelligence requirements. This enables more reliable data exchange and better-informed decision-making.'],
        ['Project Leads & Managers', 'We provide experienced professionals to coordinate teams, manage timelines and oversee project delivery. They align stakeholders, monitor progress and address delivery risks. Their focus is to keep projects on track and aligned with business objectives.'],
        ['Business Application Consultants', 'Our consultants support organizations working with Microsoft Dynamics, Salesforce and ServiceNow. They help align platform capabilities with business processes and operational requirements. From implementation to optimization, they contribute to effective adoption and performance.'],
      ]),
      details('Project Scope', 'scope', [
        ['SAP S/4HANA Rollouts', 'We support SAP S/4HANA deployments from initial scoping and solution design to implementation and rollout. Our teams help align core processes, coordinate stakeholders and prepare business units for adoption. We focus on consistency, scalability and business continuity.'],
        ['ERP & CRM Deployments', 'We support the implementation of enterprise resource planning and customer relationship management platforms. From requirements gathering to configuration and deployment, we help ensure alignment between technology and business needs. Our approach promotes adoption and long-term value.'],
        ['SAP Service Centre Support', 'We provide specialized expertise to support SAP service centre operations and ongoing business requirements. Our consultants contribute to issue resolution, functional support and continuous improvement. We help maintain service quality and operational continuity.'],
      ]),
    ],
    cases: ['bollore-logistics', 'cepsa', 'gerdau', 'econocom'],
    related: ['successful-sap-rollout-team'],
  },
  {
    slug: 'architecture-strategy', label: 'Architecture & Strategy', heading: 'Technology Decisions',
    intro: 'We combine strategic insight and architectural expertise to help organizations make informed technology decisions. From defining the right architecture to supporting implementation, we align technology choices with business objectives, scalability and long-term value.',
    media: 'architecture-strategy',
    sections: [
      rows('Architecture Planning', [
        ['Insights You Can Act On', 'We assess your existing architecture to identify opportunities, anticipate risks and evaluate potential solutions. Our recommendations provide a clear foundation for informed decision-making and long-term planning.'],
        ['Experts for Critical Roles', 'We connect organizations with experienced professionals for key architecture and strategy positions. Our approach ensures the right expertise to support complex initiatives and strategic technology decisions.'],
      ]),
      details('Specialist Expertise', 'specialists', [
        ['Architecture & Strategy Consultants', 'Our consultants help define technology strategies, design target architectures and align IT capabilities with business priorities. They support architectural decisions that improve scalability, resilience and operational efficiency.'],
      ]),
      details('Project Scope', 'scope', [
        ['Architecture Design & Implementation', 'We support the design and implementation of architectural frameworks aligned with your business and technology requirements. From target architecture definition to implementation planning, we help establish a scalable and consistent technology foundation.'],
        ['Impact Tracking & Reporting', 'We define relevant indicators to monitor architectural initiatives and assess their business impact. Regular reporting provides visibility into progress, risks and outcomes, enabling continuous improvement and informed decision-making.'],
      ]),
    ],
  },
  {
    slug: 'data-ai', label: 'Data & AI', heading: 'Data in practice',
    intro: 'We bring technology talent and solutions to help you use your data, improve processes and develop AI-powered insights.',
    media: 'data-ai',
    sections: [
      rows('Data Teams', [
        ['Decisions Backed by Data', 'We help organizations turn data into actionable insights that support better business decisions. By tracking key performance indicators, identifying opportunities and anticipating risks, we enable more informed and effective decision-making.'],
        ['Experts or a Full Project Team', 'We provide specialized data and AI professionals to strengthen your existing teams or deliver complete projects. From initial concept to implementation, our flexible approach adapts to your technical requirements and business objectives.'],
      ]),
      details('Specialist Expertise', 'specialists', [
        ['Data & AI Consultants', 'Our consultants combine analytical expertise and technical knowledge to transform complex data into business value. They support organizations in developing data strategies, implementing advanced analytics and identifying opportunities for AI adoption.'],
      ]),
      details('Project Scope', 'scope', [
        ['Data Platforms & Performance Analytics', 'We support the development and optimization of data platforms that consolidate information and improve visibility into business performance. Our solutions help organizations monitor key indicators, streamline reporting and make data-driven decisions.'],
        ['Data-Driven Process Optimization', 'We analyze business processes and operational data to identify inefficiencies and opportunities for improvement. Our approach helps organizations optimize workflows, improve performance and support continuous improvement.'],
        ['AI-Powered Insights', 'We help organizations leverage artificial intelligence to uncover patterns, generate insights and support decision-making. From predictive analytics to intelligent automation, we identify practical AI applications aligned with business needs.'],
      ]),
    ],
  },
  {
    slug: 'cloud-technology', label: 'Cloud & Technology', heading: 'Cloud infrastructure',
    intro: 'We help optimise infrastructure, streamline cloud operations and support technology that can scale securely.',
    media: 'cloud-technology',
    sections: [
      rows('Cloud Teams', [
        ['On-Demand Teams', 'We provide skilled cloud and technology professionals who integrate seamlessly into your existing teams and workflows. Whether you need dedicated experts or a blended delivery team, we adapt our approach to your project requirements.'],
        ['Flexible Expertise', 'We connect you with qualified professionals through permanent recruitment and contract assignments. Our flexible model allows you to scale technical capabilities as your projects and business needs evolve.'],
      ]),
      details('Specialist Expertise', 'specialists', [
        ['Infrastructure & Cloud Consultants', 'Our consultants help organizations design, manage and optimize cloud environments and IT infrastructure. They combine technical expertise with a practical understanding of performance, security and business continuity requirements.'],
      ]),
      details('Project Scope', 'scope', [
        ['Infrastructure Optimization', 'We assess your existing infrastructure to identify performance improvements, reduce operational complexity and optimize resource utilization. Our recommendations focus on efficiency, reliability and cost control.'],
        ['Cloud Operations', 'We support the day-to-day management, monitoring and continuous improvement of cloud environments. Our approach helps maintain service availability, operational stability and efficient resource management.'],
        ['Scalable & Secure Infrastructure', 'We design and support infrastructure that adapts to changing business demands while maintaining strong security standards. From scalability to resilience, we help build environments that support sustainable growth and reliable operations.'],
      ]),
    ],
  },
  {
    slug: 'cybersecurity-risk', label: 'Cybersecurity & Risk', heading: 'Cybersecurity & Risk',
    intro: 'We help organizations strengthen their security posture, manage technology risks and protect critical business assets. Our approach combines specialized expertise, risk awareness and practical recommendations to support resilient and secure operations.',
    media: 'cybersecurity-risk',
    sections: [
      details('Specialist Expertise', 'specialists', [
        ['Cybersecurity & Risk Consultants', 'Our consultants help identify vulnerabilities, assess security risks and strengthen organizational resilience. They support the implementation of security measures aligned with business objectives and industry standards. Their focus is on reducing exposure and building a proactive security culture.'],
      ]),
      details('Project Scope', 'scope', [
        ['Security & Risk Priorities', 'We assess your security landscape to identify critical risks and define clear priorities. Our recommendations help organizations allocate resources effectively and strengthen their security controls. We support a structured approach to risk mitigation, compliance and continuous improvement.'],
      ]),
    ],
  },
];

type Industry = Omit<Entry, 'sections' | 'media'> & { priorities: Pair[] };
function industry({ priorities, ...entry }: Industry): Entry {
  return { ...entry, media: entry.slug, sections: [rows('Sector priorities', priorities)] };
}

export const industries = [
  industry({
    slug: 'industrial-energy', label: 'Industrial & Energy', heading: 'Industrial operations',
    intro: 'Specialist teams for industrial and energy projects, from factory operations to the grid.',
    priorities: [
      ['Scaling AI and Smart Operations', 'Manufacturers and energy companies are moving AI and automation from pilots to large-scale operations, improving efficiency, predictive maintenance and decision-making across factory floors and energy grids.'],
      ['Skills That Keep Pace with Technology', 'Finding, developing and retaining the right talent helps industrial and energy teams adapt to evolving technologies, support digital transformation and deliver long-term operational performance.'],
    ],
    cases: ['cepsa', 'gerdau'], capabilities: ['business-applications', 'change-transformation', 'data-ai'],
  }),
  industry({
    slug: 'technology-telecoms', label: 'Technology & Telecoms', heading: 'Networks and platforms',
    intro: 'Technology specialists for telecoms, cloud infrastructure and digital products.',
    priorities: [
      ['Making AI Work at Scale', 'Technology and telecom companies are integrating AI into existing products, platforms and tools to improve customer experiences, automate processes and deliver smarter, more efficient services.'],
      ['Infrastructure for AI Demand', 'The growing adoption of AI is increasing demand for data centres, computing power and reliable connectivity. Building and operating this infrastructure requires the right technical expertise to ensure performance, scalability and resilience.'],
    ],
    cases: ['econocom'], capabilities: ['data-ai', 'cloud-technology', 'architecture-strategy'],
  }),
  industry({
    slug: 'consumer', label: 'Consumer', heading: 'Retail and consumer goods',
    intro: 'Teams for retail and consumer goods projects, from operations to the customer experience.',
    priorities: [
      ['Focus and speed', 'Consumer businesses are streamlining their product portfolios, prioritizing key growth opportunities and accelerating decision-making to respond more effectively to changing market demands and consumer expectations.'],
      ['AI in the Customer Experience', 'AI is transforming how consumers discover, compare and choose products. Brands need to adapt their digital strategies, strengthen their online visibility and create relevant, personalized experiences across the customer journey.'],
    ],
    capabilities: ['business-applications', 'data-ai', 'change-transformation'],
  }),
  industry({
    slug: 'financial-services', label: 'Financial Services', heading: 'Banking and finance',
    intro: 'Technology specialists for banks and financial institutions modernising their core systems and operations.',
    priorities: [
      ['Modernising Core Systems', 'Financial institutions are modernising legacy banking platforms to improve system integration, strengthen operational resilience and unlock the value of data and AI while reducing complexity and technology risks.'],
      ['Preparing for AI Disruption', 'AI is reshaping banking operations, customer services and decision-making. Financial institutions need to assess its potential impact, identify opportunities for adoption and develop the skills required to adapt responsibly and remain competitive.'],
    ],
    capabilities: ['business-applications', 'change-transformation', 'architecture-strategy', 'cybersecurity-risk'],
  }),
  industry({
    slug: 'public-sector', label: 'Public Sector', heading: 'Public services',
    intro: 'Specialists who help public institutions redesign and deliver services.',
    priorities: [
      ['Redesigning How Government Works', 'Public institutions are transforming their operating models to modernise public services, simplify processes and improve service delivery while responding to evolving citizen expectations and increasing demands for efficiency.'],
      ['People and AI Working Together', 'With budgets under pressure, public institutions need to combine human expertise with AI-driven solutions. Clear governance, workforce development and responsible technology adoption are essential to scaling innovation while maintaining accountability and service quality.'],
    ],
    capabilities: ['change-transformation', 'architecture-strategy', 'data-ai'],
  }),
  industry({
    slug: 'private-equity-venture-capital', label: 'Private Equity & Venture Capital', heading: 'Portfolio operations',
    intro: 'Technology specialists for investment funds and their portfolio companies.',
    priorities: [
      ['Value Creation Through Operations', 'In a higher-cost environment, portfolio companies need to improve operational efficiency, optimise costs and accelerate growth. Investors are increasingly focused on execution and measurable performance to strengthen business value.'],
      ['Talent as a Differentiator', 'Access to the right talent is essential to delivering investment plans and accelerating growth. Building strong teams, securing key expertise and strengthening operational capabilities from day one help portfolio companies achieve their strategic objectives.'],
    ],
    capabilities: ['architecture-strategy', 'change-transformation', 'data-ai'],
  }),
];
