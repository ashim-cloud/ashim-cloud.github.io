/* ==========================================================
   Portfolio — script.js
   Edit CONFIG + the data arrays below; everything else is animation.
   ========================================================== */
const CONFIG = {
  name: 'ASHIM',                    // nav, hero, about
  fullName: 'ASHIM',        // intro screen
  links: {                           // 👈 put your real profile URLs here
    linkedin: 'https://www.linkedin.com/in/ashim-cloud',
    github: 'https://github.com/ashim-cloud',
  },
  email: 'ashimmunvar4@gmail.com',
  resume: 'assets/docs/resume.pdf',  // 👈 path to your resume PDF
  roles: ['Solution Architect', 'Cloud Engineer', 'DevOps Engineer', 'Vibe Coder']
};
window.ENABLE_SECURITY = true; // line 16: set true to enable security.js, false to disable

// Ordered strictly from most detailed (top) → concise (bottom)
const SKILLS = [
  {
    name: 'AWS',
    sub: '6× Certified · Cloud',
    icon: 'svg:<path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 16.9 8.5a4 4 0 0 1 .6 10.5z"/>',
    featured: true,
    details: {
      eyebrow: '6× AWS Certified · Cloud Architecture & Engineering',
      intro: '6× AWS Certified cloud professional specializing in scalable multi-account architecture, cloud migrations, SOC 2 compliance, and production engineering.',
      certs: [
        'AWS Certified Cloud Practitioner',
        'AWS Certified AI Practitioner',
        'AWS AI Business Strategist',
        'AWS Certified Solutions Architect – Associate',
        'AWS Certified CloudOps Engineer – Associate',
        'AWS Certified Developer – Associate'
      ],
      highlights: [
        'Migration (7 Rs)',
        'MAP (Migration Acceleration Program)',
        'Cloud Architect',
        'Cloud Engineer',
        'SOC 2 Compliance',
        'Landing Zone'
      ],
      servicesTitle: 'AWS Services',
      services: [
        'EC2', 'S3', 'EKS', 'IAM', 'SNS', 'SQS', 'Lambda', 'CloudTrail',
        'CloudWatch', 'CloudFront', 'WAF', 'Load Balancer (ALB / NLB)', 'ECS',
        'KMS', 'Step Functions', 'DynamoDB', 'Cognito', 'IAM Identity Center',
        'Inspector', 'GuardDuty', 'Security Hub', 'VPC', 'SageMaker',
        'API Gateway', 'CodePipeline', 'CodeBuild', 'ECR', 'CodeConnections',
        'Amazon Bedrock', 'EventBridge', 'RDS', 'Route 53', 'Secrets Manager',
        'Systems Manager (SSM)', 'Auto Scaling', 'EBS', 'EFS', 'CloudFormation',
        'AWS Backup', 'AWS Config', 'Organizations', 'Transit Gateway', 'ACM', 'SES'
      ]
    }
  },
  {
    name: 'Kubernetes',
    sub: 'EKS · Orchestration',
    icon: 'img:kubernetes',
    featured: true,
    details: {
      eyebrow: 'Container Orchestration · GitOps & GPU Workloads',
      intro: 'Experienced in creating Docker images and CI/CD pipelines, setting up monitoring and observability, authoring Kubernetes YAML manifest files, and managing GPU worker nodes.',
      servicesTitle: 'Ecosystem & Capabilities',
      services: [
        'Amazon EKS',
        'Docker',
        'ArgoCD',
        'Helm',
        'Karpenter',
        'AWS Load Balancer Controller',
        'External Secrets Operator (Stakater)',
        'Reloader',
        'YAML Manifests',
        'GPU Worker Nodes',
        'Monitoring & Observability'
      ]
    }
  },
  {
    name: 'Azure',
    sub: '2× Certified · Cloud',
    icon: 'img:microsoftazure',
    featured: true,
    details: {
      eyebrow: '2× Azure Certified · Cloud Administration',
      intro: 'Certified in Microsoft Azure fundamentals and administration, managing identity, networking, compute, and governance across enterprise cloud workloads.',
      certs: [
        'AZ-900: Microsoft Azure Fundamentals',
        'AZ-104: Microsoft Azure Administrator'
      ],
      servicesTitle: 'Widely Used Azure Services',
      services: [
        'Entra ID', 'Virtual Machines', 'AKS', 'Blob Storage',
        'Virtual Network (VNet)', 'Azure Functions', 'Azure Monitor',
        'Key Vault', 'NSG', 'Load Balancer', 'App Service', 'Azure SQL',
        'RBAC', 'Azure Policy', 'Container Registry (ACR)', 'Azure DevOps'
      ]
    }
  },
  {
    name: 'AI, ML & GenAI',
    sub: 'Intelligent Systems',
    icon: 'svg:<path d="M12 3l1.9 5.3L19.2 10l-5.3 1.9L12 17.2l-1.9-5.3L4.8 10l5.3-1.7z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    featured: true,
    details: {
      eyebrow: 'Artificial Intelligence · GenAI & Model Deployment',
      intro: 'Designing and deploying Generative AI and ML workloads on cloud platforms and GPU-backed Kubernetes clusters.',
      servicesTitle: 'Focus Areas & Tools',
      services: [
        'Prompt Engineering',
        'Hugging Face',
        'Amazon SageMaker',
        'Amazon Bedrock',
        'Deploying Models on GPU in Kubernetes'
      ]
    }
  },
  {
    name: 'Zabbix',
    sub: 'Monitoring',
    icon: 'svgfill:<rect x="2" y="2" width="20" height="20" rx="3"/><path fill="#fff" d="M6.8 6.8h10.4v1.9L9.8 15.3h7.6v1.9H6.6v-1.9l7.4-6.6H6.8z"/>',
    featured: true,
    details: {
      eyebrow: 'Infrastructure Monitoring & Alerting',
      intro: 'Deploying and managing end-to-end infrastructure monitoring using the full Zabbix stack across cloud and on-premise servers.',
      servicesTitle: 'Zabbix Components',
      services: [
        'Zabbix Server',
        'Zabbix Proxy',
        'Zabbix Web',
        'Zabbix Agent',
        'Zabbix Agent 2'
      ]
    }
  },
  {
    name: 'DevOps',
    sub: 'CI/CD & Automation',
    icon: 'svg:<path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/>',
    featured: true,
    details: {
      eyebrow: 'CI/CD · Infrastructure Automation',
      intro: 'Building automated delivery pipelines and Infrastructure as Code workflows for reliable, repeatable cloud releases.',
      servicesTitle: 'DevOps Tools & Pipelines',
      services: ['AWS CodePipeline', 'Azure DevOps', 'Jenkins', 'GitHub Actions']
    }
  },
  {
    name: 'Python',
    sub: 'boto3 · NumPy · Pandas',
    icon: 'img:python',
    featured: true,
    details: {
      eyebrow: 'Programming · Cloud Automation & Data',
      intro: 'Using Python for AWS cloud automation, scripting, API integration, and data workflows.',
      servicesTitle: 'Key Libraries',
      services: ['boto3', 'NumPy', 'Pandas']
    }
  },
  {
    name: 'Linux',
    sub: 'Ubuntu · Amazon Linux',
    icon: 'img:linux',
    featured: true,
    details: {
      eyebrow: 'Operating Systems · Server Administration',
      intro: 'Hands-on Linux administration, shell scripting, security hardening, and production troubleshooting.',
      servicesTitle: 'Distributions',
      services: ['Ubuntu', 'Amazon Linux']
    }
  },
  {
    name: 'GitHub',
    sub: 'Actions · Branching',
    icon: 'img:github',
    featured: true,
    details: {
      eyebrow: 'Version Control · CI/CD Workflows',
      intro: 'Managing collaborative repositories, automated workflows, and release controls.',
      servicesTitle: 'Practices & Features',
      services: ['GitHub Actions', 'Branching Strategy']
    }
  },
  {
    name: 'Database',
    sub: 'MySQL · DynamoDB',
    icon: 'svg:<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>',
    featured: true,
    details: {
      eyebrow: 'Relational & NoSQL Databases',
      intro: 'Working with both relational and serverless NoSQL databases for scalable cloud applications.',
      servicesTitle: 'Databases',
      services: ['MySQL', 'DynamoDB']
    }
  }
];

const MORE_SKILLS = ['Docker', 'HTML', 'CSS', 'JS', 'Prometheus', 'Grafana', 'MySQL', 'API'];
const STEPS = [
  [
    'Understand',
    'I begin by understanding the problem, identifying requirements, and defining the desired outcome. I break complex ideas into smaller, manageable tasks before choosing the right technologies.',
    ['Ideas', 'Requirements', 'Planning'],
    'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z'
  ],
  [
    'Explore',
    'I research suitable technologies and plan the architecture before implementation. Whether it is cloud infrastructure, an AI-powered application, or a software project, I focus on choosing the right tools for the job.',
    ['Research', 'Architecture', 'Technology'],
    'M12 19l7-7-3-3-7 7-1 4zM15 6l3 3'
  ],
  [
    'Build',
    'I turn plans into working solutions using programming, cloud platforms, and modern development tools. I focus on clean implementation, reliable infrastructure, automation, and practical problem-solving.',
    ['Python', 'AWS & Azure', 'Development'],
    'M8 7l-5 5 5 5M16 7l5 5-5 5'
  ],
  [
    'Test & Improve',
    'I validate the solution, troubleshoot issues, and improve its reliability and performance. I believe every project can be improved through testing, monitoring, feedback, and continuous learning.',
    ['Testing', 'Monitoring', 'Optimization'],
    'M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z'
  ]
];
const PROJECTS = [
  {
    title: 'AWS MAP – On-Premises to AWS Migration',
    label: '3 Client Engagements',
    badge: 'Cloud Migration',
    bg: 'linear-gradient(135deg,#0e1022,#243b6b)',
    summary: 'Delivered AWS infrastructure engineering across three separate client engagements under the AWS Migration Acceleration Program (MAP), supporting the transition from traditional on-premises environments to AWS cloud infrastructure through infrastructure provisioning, networking, security, automation, and deployment.',
    tags: ['AWS Cloud', 'Cloud Migration', 'VPC & Networking', 'EC2', 'IAM & Security'],
    details: {
      overview: "Worked on three individual client engagements under AWS MAP, contributing to cloud migration initiatives focused on transitioning existing on-premises infrastructure and workloads to AWS. Designed, provisioned, and configured AWS target environments to support migrated workloads, ensuring secure, scalable, and reliable cloud infrastructure aligned with each client's requirements.",
      responsibilities: [
        'Implemented AWS cloud infrastructure to support the migration of existing on-premises workloads.',
        'Designed and provisioned target AWS environments based on individual client infrastructure requirements.',
        'Configured VPCs, subnets, route tables, gateways, and network connectivity.',
        'Implemented IAM roles, policies, security groups, and access management.',
        'Provisioned compute, storage, database, and other AWS resources as required.',
        'Automated infrastructure provisioning using Infrastructure as Code (IaC).',
        'Supported cloud deployment, infrastructure configuration, and migration readiness.',
        'Established monitoring, security, and operational configurations for migrated environments.'
      ],
      focusTitle: 'Technology & Engineering Focus',
      focus: [
        'AWS Cloud',
        'On-Premises to Cloud Migration',
        'VPC & Networking',
        'EC2',
        'IAM & Security',
        'Infrastructure as Code',
        'Cloud Automation',
        'Monitoring'
      ]
    }
  },
  {
    title: 'MaaS – Monitoring as a Service',
    label: 'Platform Architecture & Implementation',
    badge: '100+ Tenants',
    bg: 'linear-gradient(135deg,#7a3110,#b5521b)',
    summary: 'Designed and implemented a centralized, multi-tenant Monitoring as a Service (MaaS) platform capable of supporting 100+ tenants. Built a scalable monitoring architecture to provide centralized infrastructure visibility, operational insights, and proactive monitoring across multiple client environments.',
    tags: ['AWS EKS', 'Zabbix', 'Helm', 'Argo CD', 'Terraform'],
    details: {
      overview: 'MaaS is a centralized monitoring platform designed to deliver monitoring capabilities as a service. The platform follows a multi-tenant architecture, enabling centralized management and monitoring of infrastructure across multiple client environments.',
      responsibilities: [
        'Designed the overall architecture of a centralized monitoring platform.',
        'Implemented a scalable multi-tenant monitoring architecture.',
        'Deployed and configured monitoring infrastructure on AWS EKS.',
        'Implemented high-availability monitoring components.',
        'Integrated infrastructure monitoring, alerting, and visualization.',
        'Automated infrastructure provisioning and application deployments.',
        'Implemented secure configurations and centralized secret management.',
        'Focused on scalability, tenant isolation, and operational reliability.'
      ],
      focusTitle: 'Architecture & Technology Focus',
      focus: [
        'AWS EKS & Kubernetes',
        'Zabbix Monitoring',
        'PostgreSQL / Amazon RDS',
        'Helm & Argo CD',
        'Terraform / Infrastructure as Code',
        'AWS Systems Manager Parameter Store',
        'AWS Load Balancer Controller',
        'Monitoring & Alerting Automation'
      ],
      outcome: 'Designed and implemented a centralized monitoring solution with an architecture targeting 100+ tenants, enabling scalable monitoring operations and centralized infrastructure visibility.'
    }
  },
  {
    title: 'DevOps Engineering – CI/CD & Cloud Automation',
    label: '50+ Pipelines',
    badge: 'Automation & Deployment',
    bg: 'linear-gradient(135deg,#1c1c22,#4b5563)',
    summary: 'Engineered and implemented 50+ DevOps pipelines integrating CI/CD, Infrastructure as Code, and cloud automation. Streamlined application deployment and infrastructure provisioning through automated workflows across cloud environments.',
    tags: ['CodePipeline', 'Terraform', 'Docker', 'Kubernetes', 'Python'],
    details: {
      overview: 'Worked on designing, implementing, and maintaining automated DevOps workflows to simplify application delivery, infrastructure provisioning, and cloud operations.',
      responsibilities: [
        'Designed and implemented 50+ CI/CD pipelines.',
        'Automated application build, deployment, and release workflows.',
        'Integrated Infrastructure as Code into deployment processes.',
        'Automated cloud resource provisioning and configuration.',
        'Implemented containerized application deployment workflows.',
        'Integrated AWS services with DevOps automation.',
        'Worked on deployment strategies and environment-specific configurations.',
        'Improved deployment consistency and reduced repetitive manual operations.'
      ],
      focusTitle: 'Architecture & Technology Focus',
      focus: [
        'AWS CodePipeline',
        'AWS CodeBuild',
        'Amazon ECR',
        'Amazon ECS / EKS',
        'Terraform',
        'AWS CloudFormation',
        'Docker & Kubernetes',
        'Git-based CI/CD workflows',
        'Shell Scripting & Python'
      ],
      outcome: 'Successfully delivered 50+ CI/CD pipelines and automation workflows, improving deployment consistency, infrastructure management, and operational efficiency.'
    }
  }
];
const CURRENT_MONTH_YEAR = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
const EXPERIENCE = [
  [
    `Oct 2025 — ${CURRENT_MONTH_YEAR} (Present)`,
    'Full Time',
    'Associate Cloud Engineer',
    'Precision Informatic Pvt Ltd',
    [
      'Cloud Deployment',
      'Infrastructure Monitoring',
      'Cloud Infrastructure Management',
      'Linux Administration',
      'Troubleshooting P1 Tickets',
      'Automation',
      'Development'
    ],
    [
      'AWS',
      'Azure',
      'Linux',
      'Zabbix',
      'System Design',
      'Kubernetes',
      'Docker',
      'Jenkins',
      'Terraform',
      'GitHub',
      'GitHub Actions',
      'Python',
      'Database',
      'Migration',
      'Networking'
    ],
    {
      intro: 'I have been working at Precision Informatic Pvt Ltd since October 2025, contributing across cloud architecture, deployment, automation, and production operations.',
      journey: [
        [
          'Oct 2025 — Dec 2025',
          'Training Phase',
          'Built strong hands-on foundations in cloud platforms, Linux administration, networking, monitoring, and core DevOps practices.',
          false
        ],
        [
          'Jan 2026 — Mar 2026',
          'Cloud Engineer (Operations Team)',
          'Managed cloud environments across AWS and Azure, supported infrastructure monitoring with Zabbix, resolved P1 incidents, and maintained system reliability.',
          false
        ],
        [
          `Apr 2026 — ${CURRENT_MONTH_YEAR} (Present)`,
          'Cloud Engineer (Deployment Team)',
          'Leading client architecture proposals, Infrastructure as Code (IaC) builds, CI/CD delivery pipelines, cloud automation, and structured operations handovers.',
          true
        ]
      ],
      responsibilities: [
        'Collaborate with new clients to understand requirements, propose scalable cloud architecture solutions, and build them end to end.',
        'Deliver provisioned infrastructure using Infrastructure as Code (IaC) and complete smooth handovers to the operations team with thorough knowledge transfer (KT).',
        'Replace repetitive manual cloud operations by designing and implementing reliable automation solutions.',
        'Build and maintain CI/CD pipelines to enable continuous delivery, continuous deployment, and streamlined release workflows.'
      ]
    }
  ]
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => 1 - Math.pow(1 - t, 3);
const pad = n => String(n).padStart(2, '0');

/* ---------- config → DOM ---------- */
$$('[data-brand-name]').forEach(e => e.textContent = CONFIG.name);
$$('[data-brand-mail]').forEach(e => { e.textContent = CONFIG.email; e.href = 'mailto:' + CONFIG.email; });
document.title = CONFIG.name + '.| Cloud & DevOps Engineer';
$$('[data-full-name]').forEach(e => e.textContent = CONFIG.fullName);

/* ---------- render data ---------- */
function renderSkillIcon(icon, fallback) {
  if (!icon) return fallback.slice(0, 2).toUpperCase();
  if (icon.startsWith('svgfill:')) {
    return `<svg class="ico-fill" viewBox="0 0 24 24" aria-hidden="true">${icon.slice(8)}</svg>`;
  }
  if (icon.startsWith('svg:')) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${icon.slice(4)}</svg>`;
  }
  const slug = icon.startsWith('img:') ? icon.slice(4) : icon;
  return `<img src="https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/${slug}.svg" alt="" onerror="this.replaceWith(document.createTextNode('${fallback.slice(0, 2).toUpperCase()}'))">`;
}

$('#skillGrid').innerHTML = SKILLS.map((s, i) => `
  <div class="skill ${s.featured ? 'is-featured' : ''} ${s.details ? 'is-clickable' : ''}" style="--i:${i % 12}" data-skill-index="${i}" ${s.details ? `tabindex="0" role="button" aria-haspopup="dialog" aria-label="View details for ${s.name}"` : ''}>
    <div class="ico">${renderSkillIcon(s.icon, s.name)}</div>
    <h4>${s.name}</h4>
    <small>${s.sub}</small>
    ${s.details ? '<span class="sk-hint">View details →</span>' : ''}
  </div>`).join('');

const moreGrid = $('#moreSkillsGrid');
if (moreGrid) {
  moreGrid.innerHTML = MORE_SKILLS.map(label => `<span class="svc-box">${label}</span>`).join('');
}

// Down-arrow toggle for additional small skill boxes
(function initMoreSkills() {
  const btn = $('#moreSkillsBtn');
  const panel = $('#moreSkillsPanel');
  if (!btn || !panel) return;
  btn.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    panel.setAttribute('aria-hidden', String(!open));
    const lbl = btn.querySelector('span');
    if (lbl) lbl.textContent = open ? 'Hide skills' : 'More skills';
  });
})();

// Skill expanded popup (AWS, Azure, DevOps, Python) — light frosted backdrop, Esc / outside click closes
(function initSkillModal() {
  const modal = $('#skillModal');
  const body = $('#skillModalBody');
  const titleEl = $('#skillModalTitle');
  const eyeEl = $('#skillModalEyebrow');
  if (!modal || !body) return;
  let lastTrigger = null;

  function openSkill(idx, trigger) {
    const s = SKILLS[idx];
    if (!s || !s.details) return;
    lastTrigger = trigger || null;
    titleEl.textContent = s.name;
    if (eyeEl) eyeEl.textContent = s.details.eyebrow || 'Key Skill';

    const parts = [];
    if (s.details.intro) parts.push(`<p class="exp-intro">${s.details.intro}</p>`);
    if (s.details.certs && s.details.certs.length) {
      parts.push(`<div><div class="exp-sec-title">Certifications</div><div class="cert-grid">${s.details.certs.map(c => `<div class="cert-box">${c}</div>`).join('')}</div></div>`);
    }
    if (s.details.highlights && s.details.highlights.length) {
      parts.push(`<div><div class="exp-sec-title">Key Highlights</div><div class="hl-grid">${s.details.highlights.map(h => `<span class="hl-pill">${h}</span>`).join('')}</div></div>`);
    }
    if (s.details.services && s.details.services.length) {
      parts.push(`<div><div class="exp-sec-title">${s.details.servicesTitle || 'Services'}</div><div class="svc-grid">${s.details.services.map(x => `<span class="svc-box">${x}</span>`).join('')}</div></div>`);
    }
    body.innerHTML = parts.join('');
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    const closeBtn = modal.querySelector('.modal-x');
    if (closeBtn) closeBtn.focus();
  }

  function closeSkill() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  $$('.skill.is-clickable', $('#skillGrid')).forEach(card => {
    card.addEventListener('click', () => {
      card.classList.remove('click-glow');
      void card.offsetWidth;
      card.classList.add('click-glow');
      setTimeout(() => card.classList.remove('click-glow'), 700);
      openSkill(Number(card.dataset.skillIndex), card);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSkill(Number(card.dataset.skillIndex), card);
      }
    });
  });
  $$('[data-skill-close]', modal).forEach(el => el.addEventListener('click', closeSkill));
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeSkill(); });
})();

$('#steps').innerHTML = STEPS.map(([t, p, tags, d], i) => `
  <article class="step" style="--i:${i}">
    <div class="top"><div class="ic"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></div><span class="no">Stage ${pad(i + 1)}</span></div>
    <h4>${t}</h4><p>${p}</p><div class="chips">${tags.map(x => `<span>${x}</span>`).join('')}</div>
  </article>`).join('');

const WORK_ICONS = [
  // 01: Cloud migration
  '<path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 16.9 8.5a4 4 0 0 1 .6 10.5z"/><path d="M12 11v5m0-5l-2 2m2-2l2 2"/>',
  // 02: Monitoring / pulse
  '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  // 03: CI/CD pipeline
  '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h7M6 8.5V12a4 4 0 0 0 4 4h2M18 8.5V12a4 4 0 0 1-4 4"/>'
];

$('#projectGrid').innerHTML = PROJECTS.map((w, i) => `
  <article class="project work-card" style="--i:${i}" data-work-index="${i}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="View details for ${w.title}">
    <span class="w-watermark" aria-hidden="true">${pad(i + 1)}</span>
    <div class="w-head">
      <div class="w-brand">
        <span class="w-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${WORK_ICONS[i] || WORK_ICONS[0]}</svg></span>
        <span class="w-num">${pad(i + 1)}</span>
      </div>
      <span class="w-pill">${w.badge}</span>
    </div>
    <span class="w-eyebrow">${w.label}</span>
    <h3>${w.title}</h3>
    <p>${w.summary}</p>
    <div class="chips warm">${w.tags.map(x => `<span>${x}</span>`).join('')}</div>
    <div class="w-foot">
      <span class="w-link">View details</span>
      <span class="w-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
    </div>
  </article>
`).join('');

/* ---------- Work expanded popup (light frosted backdrop, Esc / outside click closes) ---------- */
(function initWorkModal() {
  const modal = $('#workModal');
  const body = $('#workModalBody');
  const titleEl = $('#workModalTitle');
  const eyeEl = $('#workModalEyebrow');
  if (!modal || !body) return;
  let lastTrigger = null;

  function openWork(idx, trigger) {
    const w = PROJECTS[idx];
    if (!w || !w.details) return;
    lastTrigger = trigger || null;
    titleEl.textContent = w.title;
    if (eyeEl) eyeEl.textContent = `${pad(idx + 1)} · ${w.label} · ${w.badge}`;

    const d = w.details;
    const parts = [
      `<div><div class="exp-sec-title">Overview</div><p class="exp-intro">${d.overview}</p></div>`,
      `<div><div class="exp-sec-title">Key Responsibilities</div><ul class="exp-resp">${d.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul></div>`,
      `<div><div class="exp-sec-title">${d.focusTitle || 'Focus Areas'}</div><div class="svc-grid">${d.focus.map(f => `<span class="svc-box">${f}</span>`).join('')}</div></div>`
    ];
    if (d.outcome) {
      parts.push(`<div class="work-outcome"><div class="exp-sec-title">Key Outcome</div><p>${d.outcome}</p></div>`);
    }
    body.innerHTML = parts.join('');
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    const closeBtn = modal.querySelector('.modal-x');
    if (closeBtn) closeBtn.focus();
  }

  function closeWork() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  $$('.project', $('#projectGrid')).forEach(card => {
    card.addEventListener('click', () => openWork(Number(card.dataset.workIndex), card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openWork(Number(card.dataset.workIndex), card);
      }
    });
  });
  $$('[data-work-close]', modal).forEach(el => el.addEventListener('click', closeWork));
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeWork(); });
})();

$('#expGrid').innerHTML = EXPERIENCE.map(([date, tag, t, role, works, tech], i) => `
  <article class="exp" style="--i:${i}" data-exp-index="${i}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="View full details for ${t} at ${role}">
    <div class="meta"><span>${date}</span><b>${tag}</b></div>
    <h4>${t}</h4><span class="role">${role}</span>
    <div class="exp-cols">
      <div><h5>Regular works</h5><ul>${works.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div><h5>Technologies</h5><div class="chips">${tech.map(x => `<span>${x}</span>`).join('')}</div></div>
    </div>
    <span class="exp-open-hint">Click to view full journey →</span>
  </article>`).join('');

/* ---------- Experience expanded popup (light backdrop, Esc / outside click closes) ---------- */
(function initExpModal() {
  const modal = $('#expModal');
  const body = $('#expModalBody');
  const titleEl = $('#expModalTitle');
  if (!modal || !body) return;
  let lastTrigger = null;

  function openExp(idx, trigger) {
    const item = EXPERIENCE[idx];
    if (!item || !item[6]) return;
    const [date, , t, company, works, tech, details] = item;
    lastTrigger = trigger || null;
    titleEl.textContent = t;
    const eye = modal.querySelector('.exp-m-eyebrow');
    if (eye) eye.textContent = `${company} · ${date}`;

    body.innerHTML = `
      <p class="exp-intro">${details.intro}</p>
      <div>
        <div class="exp-sec-title">Career Journey</div>
        <div class="exp-journey">
          ${details.journey.map(([d, role, desc, isCur]) => `
            <div class="exp-step ${isCur ? 'current' : ''}">
              <span class="exp-step-date">${d}</span>
              <span class="exp-step-role">${role}</span>
              <p>${desc}</p>
            </div>`).join('')}
        </div>
      </div>
      <div>
        <div class="exp-sec-title">Key Responsibilities</div>
        <ul class="exp-resp">${details.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
      </div>
      <div class="exp-cols">
        <div>
          <div class="exp-sec-title">Regular works</div>
          <ul class="exp-resp">${works.map(w => `<li>${w}</li>`).join('')}</ul>
        </div>
        <div>
          <div class="exp-sec-title">Technologies</div>
          <div class="chips">${tech.map(x => `<span>${x}</span>`).join('')}</div>
        </div>
      </div>
    `;
    modal.classList.add('open');
    document.body.classList.add('modal-open');
    const closeBtn = modal.querySelector('.modal-x');
    if (closeBtn) closeBtn.focus();
  }

  function closeExp() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  $$('.exp', $('#expGrid')).forEach(card => {
    card.addEventListener('click', () => openExp(Number(card.dataset.expIndex), card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openExp(Number(card.dataset.expIndex), card);
      }
    });
  });
  $$('[data-exp-close]', modal).forEach(el => el.addEventListener('click', closeExp));
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeExp(); });
})();

/* ---------- always start at top on load / refresh ---------- */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
if (location.hash) history.replaceState(null, '', location.pathname + location.search);

/* ---------- loader: click to enter, or auto-enter after 15 seconds ---------- */
(function initLoader() {
  let entered = false;
  let autoTimer = null;
  function enterSite() {
    if (entered) return;
    entered = true;
    clearTimeout(autoTimer);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    $('#loader').classList.add('done');
    document.body.classList.remove('is-loading');
    startHero();
  }
  $('#enterBtn').addEventListener('click', enterSite, { once: true });
  autoTimer = setTimeout(enterSite, 15000);
})();

/* ---------- hero: staggered reveal + typing ---------- */
function startHero() {
  $$('.hero [data-reveal-line], .hero [data-reveal], .hero [data-reveal-right]').forEach((el, i) =>
    setTimeout(() => el.classList.add('in'), 150 + i * 140));
  typeLoop();
}
function typeLoop() {
  const el = $('#typed'); let r = 0, c = 0, del = false;
  (function tick() {
    const word = CONFIG.roles[r];
    el.textContent = word.slice(0, c);
    let wait = del ? 45 : 95;
    if (!del && c === word.length) { del = true; wait = 1800; }
    else if (del && c === 0) { del = false; r = (r + 1) % CONFIG.roles.length; wait = 350; }
    else c += del ? -1 : 1;
    setTimeout(tick, wait);
  })();
}

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in'); io.unobserve(e.target);
    setTimeout(() => e.target.classList.add('settled'), 1600);   // quick hover transitions after reveal
  }
}), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal],[data-reveal-right],.skill,.project,.exp,.mega')
  .filter(el => !el.closest('.hero')).forEach(el => io.observe(el));

/* ---------- nav: scrollspy + mobile ---------- */
const links = $$('#navLinks a');
const ids = links.map(a => a.getAttribute('href').slice(1));
function spy() {
  let cur = ids[0];
  ids.forEach(id => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = id; });
  if (cur === 'process') cur = 'skills';
  if (cur === 'experience') cur = 'projects';
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}
$('#burger').onclick = () => $('#navLinks').classList.toggle('open');
links.forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));

/* ---------- stable TV with 9 razor-sharp 600x800 2D head-only cursor poses (+ pause/resume) ---------- */
(function initHeadFollow() {
  const screen = $('#avatarScreen');
  const canvas = $('#headCanvas');
  if (!screen || !canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  const CW = 600, CH = 800;
  // 3x3 atlas order: 0=NW, 1=N, 2=NE, 3=W, 4=C, 5=E, 6=SW, 7=S, 8=SE
  // 8 compass sectors ordered clockwise from East (0 deg): E, SE, S, SW, W, NW, N, NE
  const SECTOR_TO_CELL = [5, 8, 7, 6, 3, 0, 1, 2];

  let source = null;
  let activeCell = 4; // center
  let activeSector = -1; // -1 = center
  let inView = true;
  let tabVisible = !document.hidden;

  const isActive = () => inView && tabVisible && !!source;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    }, { threshold: 0.05 }).observe(screen);
  }
  document.addEventListener('visibilitychange', () => {
    tabVisible = !document.hidden;
  });

  function drawCell(cell) {
    if (!source) return;
    const col = cell % 3;
    const row = Math.floor(cell / 3);
    ctx.drawImage(source, col * CW, row * CH, CW, CH, 0, 0, CW, CH);
  }

  function setCell(cell) {
    if (cell === activeCell) return;
    activeCell = cell;
    drawCell(cell);
  }

  function updateDirection(dx, dy) {
    if (!isActive()) return;
    const dist = Math.hypot(dx, dy);

    // Center deadzone with hysteresis so eyes rest naturally straight ahead without twitching
    const enterCenter = activeSector === -1 ? 0.28 : 0.20;
    if (dist < enterCenter) {
      activeSector = -1;
      setCell(4);
      return;
    }

    let deg = Math.atan2(dy, dx) * (180 / Math.PI);
    if (deg < 0) deg += 360;

    // Hysteresis around sector boundaries (±7 deg) prevents jitter/flicker on diagonal edges
    if (activeSector !== -1) {
      const centerDeg = activeSector * 45;
      let diff = Math.abs(deg - centerDeg);
      if (diff > 180) diff = 360 - diff;
      if (diff <= 29.5) return;
    }

    const sector = Math.floor(((deg + 22.5) % 360) / 45);
    activeSector = sector;
    setCell(SECTOR_TO_CELL[sector]);
  }

  const sheet = new Image();
  sheet.decoding = 'async';
  sheet.onload = async () => {
    try { if (sheet.decode) await sheet.decode(); } catch { }
    try {
      source = (typeof createImageBitmap === 'function') ? await createImageBitmap(sheet) : sheet;
    } catch {
      source = sheet;
    }
    drawCell(4);
    screen.classList.add('ready');
  };
  sheet.src = 'assets/images/head/poses_9.webp?v=27';

  addEventListener('pointermove', e => {
    if (!isActive()) return;
    const rect = screen.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.40;
    const rx = Math.max(rect.width * 0.55, 210);
    const ry = Math.max(rect.height * 0.65, 180);
    updateDirection((e.clientX - cx) / rx, (e.clientY - cy) / ry);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    if (!isActive()) return;
    activeSector = -1;
    setCell(4);
  });
})();

/* ---------- elastic, flippable lanyard badge ---------- */
(function lanyard() {
  const sec = $('#about'), slot = $('#lanyardZone'), tag = $('#tag'), flipper = $('#flipper'), line = $('#ropeLine');
  const TW = 230, K = .05, G = .45, DAMP = .965;     // spring, gravity, damping
  let A = { x: 0, y: 0 }, rest = { x: 0, y: 0 }, L0 = 100;
  let P = { x: 0, y: 0 }, V = { x: 0, y: 0 }, target = { x: 0, y: 0 }, grab = { x: 0, y: 0 };
  let drag = false, visible = false, flipped = false, down = null, ready = false, last = performance.now();

  function layout() {
    const s = sec.getBoundingClientRect(), r = slot.getBoundingClientRect();
    A = { x: r.left - s.left + r.width / 2, y: 0 };
    rest = { x: A.x, y: r.top - s.top - 10 };
    L0 = Math.max(60, rest.y - A.y - G / K);
    if (!ready) { P = { ...rest }; ready = true; }
  }
  function render() {
    const dx = P.x - A.x, dy = P.y - A.y, len = Math.hypot(dx, dy) || 1;
    const rawTh = Math.atan2(-dx, dy) + clamp(V.x * .02, -.5, .5);
    const tx = Math.round(P.x - TW / 2), ty = Math.round(P.y);
    const th = (!drag && Math.abs(rawTh) < 0.004 && Math.abs(V.x) < 0.02) ? 0 : rawTh;
    tag.style.transform = th === 0 ? `translate(${tx}px,${ty}px)` : `translate(${tx}px,${ty}px) rotate(${th.toFixed(4)}rad)`;
    line.setAttribute('x1', A.x); line.setAttribute('y1', A.y);
    line.setAttribute('x2', P.x); line.setAttribute('y2', P.y);
    line.style.strokeWidth = clamp(10 - Math.max(0, len - L0) * .03, 4, 10);
  }

  tag.addEventListener('pointerdown', e => {
    tag.setPointerCapture(e.pointerId);
    const s = sec.getBoundingClientRect();
    grab = { x: e.clientX - s.left - P.x, y: e.clientY - s.top - P.y };
    target = { ...P }; drag = true; tag.classList.add('dragging');
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  tag.addEventListener('pointermove', e => {
    if (!drag) return;
    const s = sec.getBoundingClientRect();
    target = { x: clamp(e.clientX - s.left - grab.x, 40, s.width - 40), y: clamp(e.clientY - s.top - grab.y, 0, s.height - 120) };
  });
  const end = e => {
    if (!drag) return;
    drag = false; tag.classList.remove('dragging');
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6 && performance.now() - down.t < 400) {
      flipped = !flipped;
      flipper.classList.toggle('flipped', flipped);   // smooth 3D flip both ways
    }
    down = null;
  };
  tag.addEventListener('pointerup', end); tag.addEventListener('pointercancel', end);

  function step(now) {
    const f = clamp((now - last) / 16.67, .4, 2.5); last = now;
    if (visible) {
      if (drag) {                                  // follows the cursor with a springy lag
        const k = Math.min(1, .28 * f), nx = P.x + (target.x - P.x) * k, ny = P.y + (target.y - P.y) * k;
        V.x = (nx - P.x) / f; V.y = (ny - P.y) / f; P.x = nx; P.y = ny;
      } else {                                     // elastic rope + gravity
        const dx = P.x - A.x, dy = P.y - A.y, len = Math.hypot(dx, dy) || 1, st = len - L0;
        let fx = 0, fy = G;
        if (st > 0) { const T = Math.min(K * st, 2.2); fx -= T * dx / len; fy -= T * dy / len; }
        const d = Math.pow(st > 0 ? DAMP : .95, f);
        V.x = (V.x + fx * f) * d; V.y = (V.y + fy * f) * d;
        const sp = Math.hypot(V.x, V.y); if (sp > 26) { V.x *= 26 / sp; V.y *= 26 / sp; }
        P.x += V.x * f; P.y += V.y * f; if (P.y < 12) { P.y = 12; V.y = Math.abs(V.y) * .3; }
      }
      render();
    }
    requestAnimationFrame(step);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { layout(); V.x += 3; } }, { threshold: .3 }).observe(sec);
  addEventListener('resize', layout); addEventListener('load', layout);
  layout(); render(); requestAnimationFrame(step);
})();

/* ---------- scroll-driven: nav scrollspy ---------- */
function onScroll() {
  spy();
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- contact form (Web3Forms + validation + country picker + silent rate limit + theme toast) ---------- */
(function initContactForm() {
  const form = $('#contactForm');
  const submitBtn = form.querySelector('button[type="submit"]');
  const toastWrap = $('#toastWrap');
  const formLoadedAt = Date.now();

  // ---- Theme toast notification (auto-dismiss, no OK button) ----
  function showToast(title, subtitle, type = 'success', duration = 3800) {
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'error' : ''}`;
    const iconSvg = type === 'error'
      ? '<svg viewBox="0 0 24 24"><path d="M12 8v5M12 16h.01"/><circle cx="12" cy="12" r="9"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>';
    toast.innerHTML = `
      <span class="toast-ico">${iconSvg}</span>
      <div class="toast-body"><b>${title}</b><p>${subtitle}</p></div>
      <span class="toast-bar" style="animation-duration:${duration}ms"></span>
    `;
    toastWrap.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 380);
    }, duration);
  }

  // ---- Rate limiting via cookie (+ localStorage sync) ----
  const COOKIE_NAME = 'cf_sent_log';
  const HOUR = 3600 * 1000;
  const DAY = 24 * HOUR;
  const WEEK = 7 * DAY;
  const MONTH = 30 * DAY;
  const LIMITS = [
    { window: HOUR, max: 3 },
    { window: DAY, max: 5 },
    { window: WEEK, max: 10 },
    { window: MONTH, max: 15 }
  ];

  function readCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : '';
  }
  function writeCookie(name, value, maxAgeSec) {
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAgeSec}; path=/; SameSite=Lax`;
  }
  function getSentTimestamps() {
    const now = Date.now();
    const parse = raw => {
      try {
        const arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr.filter(n => typeof n === 'number' && now - n < MONTH) : [];
      } catch { return []; }
    };
    const fromCookie = parse(readCookie(COOKIE_NAME));
    let fromLS = [];
    try { fromLS = parse(localStorage.getItem(COOKIE_NAME) || '[]'); } catch { }
    // Merge & deduplicate so clearing just one still respects the limit
    return [...new Set([...fromCookie, ...fromLS])].sort((a, b) => a - b);
  }
  function recordSentTimestamp() {
    const list = getSentTimestamps();
    list.push(Date.now());
    const raw = JSON.stringify(list);
    writeCookie(COOKIE_NAME, raw, Math.ceil(MONTH / 1000));
    try { localStorage.setItem(COOKIE_NAME, raw); } catch { }
  }
  function isRateLimited() {
    const now = Date.now();
    const list = getSentTimestamps();
    return LIMITS.some(({ window: w, max }) => list.filter(ts => now - ts < w).length >= max);
  }

  // ---- Country code dropdown: all countries with real flag images (default India +91) ----
  const flagUrl = iso => `https://flagcdn.com/w40/${iso.toLowerCase()}.png`;
  const COUNTRIES = [
    ['IN', 'India', '+91'],
    ['AF', 'Afghanistan', '+93'],
    ['AL', 'Albania', '+355'],
    ['DZ', 'Algeria', '+213'],
    ['AS', 'American Samoa', '+1684'],
    ['AD', 'Andorra', '+376'],
    ['AO', 'Angola', '+244'],
    ['AI', 'Anguilla', '+1264'],
    ['AG', 'Antigua & Barbuda', '+1268'],
    ['AR', 'Argentina', '+54'],
    ['AM', 'Armenia', '+374'],
    ['AW', 'Aruba', '+297'],
    ['AU', 'Australia', '+61'],
    ['AT', 'Austria', '+43'],
    ['AZ', 'Azerbaijan', '+994'],
    ['BS', 'Bahamas', '+1242'],
    ['BH', 'Bahrain', '+973'],
    ['BD', 'Bangladesh', '+880'],
    ['BB', 'Barbados', '+1246'],
    ['BY', 'Belarus', '+375'],
    ['BE', 'Belgium', '+32'],
    ['BZ', 'Belize', '+501'],
    ['BJ', 'Benin', '+229'],
    ['BM', 'Bermuda', '+1441'],
    ['BT', 'Bhutan', '+975'],
    ['BO', 'Bolivia', '+591'],
    ['BA', 'Bosnia & Herzegovina', '+387'],
    ['BW', 'Botswana', '+267'],
    ['BR', 'Brazil', '+55'],
    ['IO', 'British Indian Ocean Territory', '+246'],
    ['VG', 'British Virgin Islands', '+1284'],
    ['BN', 'Brunei', '+673'],
    ['BG', 'Bulgaria', '+359'],
    ['BF', 'Burkina Faso', '+226'],
    ['BI', 'Burundi', '+257'],
    ['KH', 'Cambodia', '+855'],
    ['CM', 'Cameroon', '+237'],
    ['CA', 'Canada', '+1'],
    ['CV', 'Cape Verde', '+238'],
    ['KY', 'Cayman Islands', '+1345'],
    ['CF', 'Central African Republic', '+236'],
    ['TD', 'Chad', '+235'],
    ['CL', 'Chile', '+56'],
    ['CN', 'China', '+86'],
    ['CO', 'Colombia', '+57'],
    ['KM', 'Comoros', '+269'],
    ['CG', 'Congo', '+242'],
    ['CD', 'Congo (DRC)', '+243'],
    ['CK', 'Cook Islands', '+682'],
    ['CR', 'Costa Rica', '+506'],
    ['CI', "Côte d'Ivoire", '+225'],
    ['HR', 'Croatia', '+385'],
    ['CU', 'Cuba', '+53'],
    ['CW', 'Curaçao', '+599'],
    ['CY', 'Cyprus', '+357'],
    ['CZ', 'Czechia', '+420'],
    ['DK', 'Denmark', '+45'],
    ['DJ', 'Djibouti', '+253'],
    ['DM', 'Dominica', '+1767'],
    ['DO', 'Dominican Republic', '+1809'],
    ['EC', 'Ecuador', '+593'],
    ['EG', 'Egypt', '+20'],
    ['SV', 'El Salvador', '+503'],
    ['GQ', 'Equatorial Guinea', '+240'],
    ['ER', 'Eritrea', '+291'],
    ['EE', 'Estonia', '+372'],
    ['SZ', 'Eswatini', '+268'],
    ['ET', 'Ethiopia', '+251'],
    ['FK', 'Falkland Islands', '+500'],
    ['FO', 'Faroe Islands', '+298'],
    ['FJ', 'Fiji', '+679'],
    ['FI', 'Finland', '+358'],
    ['FR', 'France', '+33'],
    ['GF', 'French Guiana', '+594'],
    ['PF', 'French Polynesia', '+689'],
    ['GA', 'Gabon', '+241'],
    ['GM', 'Gambia', '+220'],
    ['GE', 'Georgia', '+995'],
    ['DE', 'Germany', '+49'],
    ['GH', 'Ghana', '+233'],
    ['GI', 'Gibraltar', '+350'],
    ['GR', 'Greece', '+30'],
    ['GL', 'Greenland', '+299'],
    ['GD', 'Grenada', '+1473'],
    ['GP', 'Guadeloupe', '+590'],
    ['GU', 'Guam', '+1671'],
    ['GT', 'Guatemala', '+502'],
    ['GG', 'Guernsey', '+44'],
    ['GN', 'Guinea', '+224'],
    ['GW', 'Guinea-Bissau', '+245'],
    ['GY', 'Guyana', '+592'],
    ['HT', 'Haiti', '+509'],
    ['HN', 'Honduras', '+504'],
    ['HK', 'Hong Kong', '+852'],
    ['HU', 'Hungary', '+36'],
    ['IS', 'Iceland', '+354'],
    ['ID', 'Indonesia', '+62'],
    ['IR', 'Iran', '+98'],
    ['IQ', 'Iraq', '+964'],
    ['IE', 'Ireland', '+353'],
    ['IM', 'Isle of Man', '+44'],
    ['IL', 'Israel', '+972'],
    ['IT', 'Italy', '+39'],
    ['JM', 'Jamaica', '+1876'],
    ['JP', 'Japan', '+81'],
    ['JE', 'Jersey', '+44'],
    ['JO', 'Jordan', '+962'],
    ['KZ', 'Kazakhstan', '+7'],
    ['KE', 'Kenya', '+254'],
    ['KI', 'Kiribati', '+686'],
    ['XK', 'Kosovo', '+383'],
    ['KW', 'Kuwait', '+965'],
    ['KG', 'Kyrgyzstan', '+996'],
    ['LA', 'Laos', '+856'],
    ['LV', 'Latvia', '+371'],
    ['LB', 'Lebanon', '+961'],
    ['LS', 'Lesotho', '+266'],
    ['LR', 'Liberia', '+231'],
    ['LY', 'Libya', '+218'],
    ['LI', 'Liechtenstein', '+423'],
    ['LT', 'Lithuania', '+370'],
    ['LU', 'Luxembourg', '+352'],
    ['MO', 'Macao', '+853'],
    ['MG', 'Madagascar', '+261'],
    ['MW', 'Malawi', '+265'],
    ['MY', 'Malaysia', '+60'],
    ['MV', 'Maldives', '+960'],
    ['ML', 'Mali', '+223'],
    ['MT', 'Malta', '+356'],
    ['MH', 'Marshall Islands', '+692'],
    ['MQ', 'Martinique', '+596'],
    ['MR', 'Mauritania', '+222'],
    ['MU', 'Mauritius', '+230'],
    ['YT', 'Mayotte', '+262'],
    ['MX', 'Mexico', '+52'],
    ['FM', 'Micronesia', '+691'],
    ['MD', 'Moldova', '+373'],
    ['MC', 'Monaco', '+377'],
    ['MN', 'Mongolia', '+976'],
    ['ME', 'Montenegro', '+382'],
    ['MS', 'Montserrat', '+1664'],
    ['MA', 'Morocco', '+212'],
    ['MZ', 'Mozambique', '+258'],
    ['MM', 'Myanmar', '+95'],
    ['NA', 'Namibia', '+264'],
    ['NR', 'Nauru', '+674'],
    ['NP', 'Nepal', '+977'],
    ['NL', 'Netherlands', '+31'],
    ['NC', 'New Caledonia', '+687'],
    ['NZ', 'New Zealand', '+64'],
    ['NI', 'Nicaragua', '+505'],
    ['NE', 'Niger', '+227'],
    ['NG', 'Nigeria', '+234'],
    ['NU', 'Niue', '+683'],
    ['KP', 'North Korea', '+850'],
    ['MK', 'North Macedonia', '+389'],
    ['MP', 'Northern Mariana Islands', '+1670'],
    ['NO', 'Norway', '+47'],
    ['OM', 'Oman', '+968'],
    ['PK', 'Pakistan', '+92'],
    ['PW', 'Palau', '+680'],
    ['PS', 'Palestine', '+970'],
    ['PA', 'Panama', '+507'],
    ['PG', 'Papua New Guinea', '+675'],
    ['PY', 'Paraguay', '+595'],
    ['PE', 'Peru', '+51'],
    ['PH', 'Philippines', '+63'],
    ['PL', 'Poland', '+48'],
    ['PT', 'Portugal', '+351'],
    ['PR', 'Puerto Rico', '+1787'],
    ['QA', 'Qatar', '+974'],
    ['RE', 'Réunion', '+262'],
    ['RO', 'Romania', '+40'],
    ['RU', 'Russia', '+7'],
    ['RW', 'Rwanda', '+250'],
    ['KN', 'Saint Kitts & Nevis', '+1869'],
    ['LC', 'Saint Lucia', '+1758'],
    ['VC', 'Saint Vincent & Grenadines', '+1784'],
    ['WS', 'Samoa', '+685'],
    ['SM', 'San Marino', '+378'],
    ['ST', 'São Tomé & Príncipe', '+239'],
    ['SA', 'Saudi Arabia', '+966'],
    ['SN', 'Senegal', '+221'],
    ['RS', 'Serbia', '+381'],
    ['SC', 'Seychelles', '+248'],
    ['SL', 'Sierra Leone', '+232'],
    ['SG', 'Singapore', '+65'],
    ['SX', 'Sint Maarten', '+1721'],
    ['SK', 'Slovakia', '+421'],
    ['SI', 'Slovenia', '+386'],
    ['SB', 'Solomon Islands', '+677'],
    ['SO', 'Somalia', '+252'],
    ['ZA', 'South Africa', '+27'],
    ['KR', 'South Korea', '+82'],
    ['SS', 'South Sudan', '+211'],
    ['ES', 'Spain', '+34'],
    ['LK', 'Sri Lanka', '+94'],
    ['SD', 'Sudan', '+249'],
    ['SR', 'Suriname', '+597'],
    ['SE', 'Sweden', '+46'],
    ['CH', 'Switzerland', '+41'],
    ['SY', 'Syria', '+963'],
    ['TW', 'Taiwan', '+886'],
    ['TJ', 'Tajikistan', '+992'],
    ['TZ', 'Tanzania', '+255'],
    ['TH', 'Thailand', '+66'],
    ['TL', 'Timor-Leste', '+670'],
    ['TG', 'Togo', '+228'],
    ['TO', 'Tonga', '+676'],
    ['TT', 'Trinidad & Tobago', '+1868'],
    ['TN', 'Tunisia', '+216'],
    ['TR', 'Turkey', '+90'],
    ['TM', 'Turkmenistan', '+993'],
    ['TC', 'Turks & Caicos Islands', '+1649'],
    ['TV', 'Tuvalu', '+688'],
    ['UG', 'Uganda', '+256'],
    ['UA', 'Ukraine', '+380'],
    ['AE', 'United Arab Emirates', '+971'],
    ['GB', 'United Kingdom', '+44'],
    ['US', 'United States', '+1'],
    ['UY', 'Uruguay', '+598'],
    ['UZ', 'Uzbekistan', '+998'],
    ['VU', 'Vanuatu', '+678'],
    ['VA', 'Vatican City', '+39'],
    ['VE', 'Venezuela', '+58'],
    ['VN', 'Vietnam', '+84'],
    ['VI', 'U.S. Virgin Islands', '+1340'],
    ['YE', 'Yemen', '+967'],
    ['ZM', 'Zambia', '+260'],
    ['ZW', 'Zimbabwe', '+263']
  ];

  const ccPicker = $('#ccPicker'), ccTrigger = $('#ccTrigger'), ccFlag = $('#ccFlag'), ccDial = $('#ccDial');
  const ccSearch = $('#ccSearch'), ccList = $('#ccList'), phoneInput = $('#phoneInput');
  let selectedCountry = COUNTRIES[0]; // default India (+91)

  function setCountry(c) {
    selectedCountry = c;
    ccFlag.src = flagUrl(c[0]);
    ccFlag.alt = `${c[1]} flag`;
    ccDial.textContent = c[2];
    renderCountries(ccSearch.value);
  }
  function renderCountries(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = COUNTRIES.filter(([iso, name, dial]) =>
      !q || name.toLowerCase().includes(q) || iso.toLowerCase().includes(q) || dial.includes(q)
    );
    if (!filtered.length) {
      ccList.innerHTML = '<div class="cc-empty">No matching country</div>';
      return;
    }
    ccList.innerHTML = filtered.map(c => {
      const active = c[0] === selectedCountry[0] ? 'selected' : '';
      return `<button type="button" class="cc-opt ${active}" data-iso="${c[0]}" role="option" aria-selected="${!!active}">
        <img class="cc-flag" src="${flagUrl(c[0])}" alt="${c[1]} flag" width="20" height="14" loading="lazy" />
        <span class="cc-name">${c[1]}</span>
        <span class="cc-code">${c[2]}</span>
      </button>`;
    }).join('');
    $$('.cc-opt', ccList).forEach(opt => {
      opt.addEventListener('click', () => {
        const found = COUNTRIES.find(x => x[0] === opt.dataset.iso);
        if (found) setCountry(found);
        closePicker();
        phoneInput.focus();
      });
    });
  }
  function openPicker() {
    ccPicker.classList.add('open');
    ccTrigger.setAttribute('aria-expanded', 'true');
    ccSearch.value = '';
    renderCountries('');
    setTimeout(() => ccSearch.focus(), 40);
  }
  function closePicker() {
    ccPicker.classList.remove('open');
    ccTrigger.setAttribute('aria-expanded', 'false');
  }
  ccTrigger.addEventListener('click', () => ccPicker.classList.contains('open') ? closePicker() : openPicker());
  ccSearch.addEventListener('input', () => renderCountries(ccSearch.value));
  document.addEventListener('click', e => { if (!ccPicker.contains(e.target)) closePicker(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && ccPicker.classList.contains('open')) closePicker(); });
  setCountry(COUNTRIES[0]); // Ensure India (+91) is always default

  // ---- Input sanitization (no numbers in names, only valid phone chars) ----
  const firstInput = form.querySelector('[name="first"]');
  const lastInput = form.querySelector('[name="last"]');
  const emailInput = form.querySelector('[name="email"]');
  const msgInput = form.querySelector('[name="message"]');

  function setError(fieldName, message) {
    const wrap = form.querySelector(`.field-wrap[data-field="${fieldName}"]`);
    if (!wrap) return;
    const err = wrap.querySelector('.field-err');
    if (message) {
      wrap.classList.add('is-invalid');
      if (err) err.textContent = message;
    } else {
      wrap.classList.remove('is-invalid');
      if (err) err.textContent = '';
    }
  }

  [firstInput, lastInput].forEach(inp => {
    inp.addEventListener('input', () => {
      const cleaned = inp.value.replace(/[0-9]/g, '');
      if (cleaned !== inp.value) inp.value = cleaned;
      setError(inp.name, '');
    });
  });
  emailInput.addEventListener('input', () => setError('email', ''));
  msgInput.addEventListener('input', () => setError('message', ''));
  phoneInput.addEventListener('input', () => {
    const cleaned = phoneInput.value.replace(/[^0-9\s\-()]/g, '');
    if (cleaned !== phoneInput.value) phoneInput.value = cleaned;
    setError('phone', '');
  });

  // ---- Validation rules ----
  const NAME_RE = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'\-.]+$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateForm() {
    let valid = true;
    const first = firstInput.value.trim();
    const last = lastInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const rawPhone = phoneInput.value.trim();
    const cleanDigits = rawPhone.replace(/[\s\-()]/g, '');
    const message = msgInput.value.trim();

    if (!first) { setError('first', 'Please enter your first name.'); valid = false; }
    else if (/\d/.test(first) || !NAME_RE.test(first)) { setError('first', 'First name cannot contain numbers or special symbols.'); valid = false; }
    else setError('first', '');

    if (!last) { setError('last', 'Please enter your last name.'); valid = false; }
    else if (/\d/.test(last) || !NAME_RE.test(last)) { setError('last', 'Last name cannot contain numbers or special symbols.'); valid = false; }
    else setError('last', '');

    if (!email) { setError('email', 'Please enter your email ID.'); valid = false; }
    else if (!EMAIL_RE.test(email)) { setError('email', 'Please enter a valid email ID.'); valid = false; }
    else if (/(^|\.)example\.com$/i.test(email.split('@')[1] || '')) {
      setError('email', 'Please use a valid email address (example.com is not allowed).');
      valid = false;
    } else setError('email', '');

    if (rawPhone) {
      if (!/^\d{7,15}$/.test(cleanDigits)) {
        setError('phone', 'Please enter a valid phone number (7–15 digits).');
        valid = false;
      } else setError('phone', '');
    } else setError('phone', '');

    if (!message) { setError('message', 'Please enter your message.'); valid = false; }
    else setError('message', '');

    return { valid, first, last, email, cleanDigits, message };
  }

  // ---- Submit handler ----
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const { valid, first, last, email, cleanDigits, message } = validateForm();
    if (!valid) {
      const firstInvalid = form.querySelector('.is-invalid input, .is-invalid textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const originalHTML = submitBtn.innerHTML;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const fakeSuccess = () => {
      submitBtn.classList.add('sent');
      showToast('Message sent successfully!', "Thank you for reaching out — I'll usually reply within 48 hours.", 'success');
      form.reset();
      setTimeout(() => submitBtn.classList.remove('sent'), 2500);
    };

    // Anti-spam honeypot / super-fast bot check / silent rate limit (3/hr, 5/day, 10/wk, 15/mo)
    const botFilled = form.querySelector('[name="botcheck"]')?.checked;
    const tooFast = (Date.now() - formLoadedAt) < 2500;
    if (botFilled || tooFast || isRateLimited()) {
      setTimeout(() => {
        fakeSuccess();
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
      }, 450);
      return;
    }

    const formData = new FormData();
    const fullName = `${first} ${last}`.trim();
    formData.append('access_key', '7b3d7ae8-e72b-45d5-9871-66393ea58fd0');
    formData.append('subject', `Portfolio enquiry from ${fullName}`);
    formData.append('name', fullName);
    formData.append('first', first);
    formData.append('last', last);
    formData.append('email', email);
    if (cleanDigits) {
      formData.append('phone', `${selectedCountry[2]}${cleanDigits}`);
    }
    formData.append('message', message);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();

      if (response.ok && data.success) {
        recordSentTimestamp();
        fakeSuccess();
      } else {
        showToast('Could not send message', data.message || 'Please try again in a moment.', 'error');
      }
    } catch {
      showToast('Connection error', 'Something went wrong. Please check your internet and try again.', 'error');
    } finally {
      submitBtn.innerHTML = originalHTML;
      submitBtn.disabled = false;
    }
  });
})();


/* ---------- hero links: shake, then open + theme-matched Copy URL / Copy Email buttons ---------- */
(function initCopyActions() {
  const pop = document.createElement('button');
  pop.type = 'button';
  pop.className = 'copy-pop';
  pop.setAttribute('aria-live', 'polite');
  document.body.appendChild(pop);

  let currentText = '';
  let hideTimer = null;

  function showCopyPop(x, y, label, value) {
    currentText = value;
    clearTimeout(hideTimer);
    pop.classList.remove('copied');
    pop.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg><span>${label}</span>`;
    pop.style.left = `${Math.min(Math.max(x, 12), innerWidth - 150)}px`;
    pop.style.top = `${Math.max(y - 44, 12)}px`;
    pop.classList.add('show');
  }
  function hideCopyPop() {
    pop.classList.remove('show', 'copied');
    clearTimeout(hideTimer);
  }

  pop.addEventListener('click', async e => {
    e.stopPropagation();
    if (!currentText) return;
    try {
      await navigator.clipboard.writeText(currentText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = currentText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { }
      ta.remove();
    }
    pop.classList.add('copied');
    const lbl = pop.querySelector('span');
    if (lbl) lbl.textContent = 'Copied!';
    hideTimer = setTimeout(hideCopyPop, 1200);
  });

  // LinkedIn / GitHub: left-click opens profile, right-click shows theme Copy URL button
  $$('[data-link]').forEach(a => {
    const url = CONFIG.links[a.dataset.link];
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', e => {
      e.preventDefault();
      hideCopyPop();
      a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake');
      setTimeout(() => { window.open(url, '_blank', 'noopener'); a.classList.remove('shake'); }, 600);
    });
    a.addEventListener('contextmenu', e => {
      e.preventDefault();
      e.stopPropagation();
      const r = a.getBoundingClientRect();
      showCopyPop(e.clientX - 40, r.top, 'Copy URL', url);
    });
  });

  // Email: selectable text; left-click, right-click, or selecting shows Copy Email button (no browser Inspect menu)
  const mailEl = $('[data-brand-mail]');
  if (mailEl) {
    const showMailPop = (x) => {
      const r = mailEl.getBoundingClientRect();
      showCopyPop((typeof x === 'number' ? x : r.left + r.width / 2) - 58, r.top, 'Copy Email', CONFIG.email);
    };
    const checkSelection = () => {
      const sel = window.getSelection();
      const txt = sel ? sel.toString().trim() : '';
      if (txt && (mailEl.contains(sel.anchorNode) || mailEl.contains(sel.focusNode))) {
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        showCopyPop(rect.left + rect.width / 2 - 58, rect.top, 'Copy Email', CONFIG.email);
      }
    };
    mailEl.addEventListener('click', e => {
      e.preventDefault();
      showMailPop(e.clientX);
    });
    mailEl.addEventListener('contextmenu', e => {
      e.preventDefault();
      e.stopPropagation();
      showMailPop(e.clientX);
    });
    mailEl.addEventListener('mouseup', () => setTimeout(checkSelection, 10));
    mailEl.addEventListener('touchend', () => setTimeout(checkSelection, 60));
  }

  document.addEventListener('mousedown', e => {
    if (!pop.contains(e.target) && !(mailEl && mailEl.contains(e.target))) hideCopyPop();
  });
  addEventListener('scroll', hideCopyPop, { passive: true });
})();

/* ---------- hover / tap to select + zoom ---------- */
function selectable(sel, group, shrinkOthers) {
  const items = $$(sel); let locked = null;
  const setActive = el => {
    items.forEach(i => i.classList.toggle('active', i === el));
    group.classList.toggle('has-active', !!el && shrinkOthers);
  };
  items.forEach(el => {
    el.addEventListener('mouseenter', () => { if (!locked) setActive(el); });
    el.addEventListener('mouseleave', () => { if (!locked) setActive(null); });
    el.addEventListener('click', () => { locked = locked === el ? null : el; setActive(locked); });
  });
  document.addEventListener('click', e => { if (locked && !e.target.closest(sel)) { locked = null; setActive(null); } });
}
/* ---------- How I Build: data packet rides gentle fiber wave, Pass skips, Replay resets ---------- */
(function rocketTimeline() {
  const tl = $('#timeline'), rocket = $('#rocket'), waveFill = $('#tlFill');
  const passBtn = $('#passBtn'), replayBtn = $('#replayBtn');
  const dots = $$('.tl-dot'), steps = $$('.step'), POS = dots.map(d => parseFloat(d.style.left));
  const mobile = matchMedia('(max-width:960px)');
  const RUN = 8000, GAP = 400;                     // ms: flight duration, brief pause before start
  const WAVE_TOP = 19, WAVE_H = 64, WAVE_W = 1100;
  const totalLen = waveFill && waveFill.getTotalLength ? waveFill.getTotalLength() : 1000;
  let t = -GAP, state = 'run', visible = false, last = performance.now(), glowTimers = [];

  // Map a horizontal percentage (0..100) to the exact point & tangent angle on the SVG wave
  function pointAtPercent(pct) {
    const len = clamp(pct / 100, 0, 1) * totalLen;
    const pt = waveFill.getPointAtLength(len);
    const prev = waveFill.getPointAtLength(Math.max(0, len - 2));
    const next = waveFill.getPointAtLength(Math.min(totalLen, len + 2));
    const angle = Math.atan2(next.y - prev.y, next.x - prev.x) * (180 / Math.PI);
    return { xPct: (pt.x / WAVE_W) * 100, yPx: WAVE_TOP + pt.y, angle };
  }

  function placeNodes() {
    if (!waveFill || !waveFill.getPointAtLength) return;
    dots.forEach((d, i) => {
      const p = pointAtPercent(POS[i]);
      d.style.left = `${p.xPct}%`;
      d.style.top = `${p.yPx}px`;
    });
  }

  function setProgress(pct) {
    if (!waveFill) return;
    waveFill.style.strokeDashoffset = String(1000 - (clamp(pct, 0, 100) * 10));
    const p = pointAtPercent(pct);
    rocket.style.left = `${p.xPct}%`;
    rocket.style.top = `${p.yPx}px`;
    rocket.style.transform = `rotate(${p.angle.toFixed(1)}deg)`;
  }

  const clearGlows = () => {
    glowTimers.forEach(clearTimeout);
    glowTimers = [];
    dots.forEach(d => d.classList.remove('glow'));
    steps.forEach(s => s.classList.remove('glow'));
  };
  const triggerGlow = i => {
    dots[i].classList.add('glow');
    steps[i].classList.add('glow');
    rocket.classList.remove('bump');
    void rocket.offsetWidth;
    rocket.classList.add('bump');
    glowTimers.push(setTimeout(() => {
      dots[i].classList.remove('glow');
      steps[i].classList.remove('glow');
    }, 950));
  };
  const showAll = on => { steps.forEach(s => s.classList.toggle('show', on)); dots.forEach(d => d.classList.toggle('on', on)); };
  const finish = () => {
    state = 'done';
    clearGlows();
    showAll(true);
    setProgress(100);
    rocket.style.opacity = 0;                      // disappear at end
    passBtn.classList.remove('show');
    replayBtn.classList.add('show');               // show icon-only replay button beside line
    pop();
  };
  const reset = () => {
    clearGlows();
    steps.forEach(s => s.classList.remove('show', 'pop'));
    dots.forEach(d => d.classList.remove('on'));
    setProgress(0);
    rocket.style.opacity = 1;
    replayBtn.classList.remove('show');
    passBtn.classList.add('show');
  };
  const pop = () => steps.forEach(s => { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); });

  placeNodes();
  setProgress(0);
  addEventListener('resize', placeNodes);

  new IntersectionObserver(([e]) => visible = e.isIntersecting, { threshold: .3 }).observe(tl);
  passBtn.addEventListener('click', () => {
    if (state !== 'done') finish();
  });
  replayBtn.addEventListener('click', () => {
    reset();
    state = 'run';
    t = -GAP;
  });
  if (mobile.matches) showAll(true);

  (function frame(now) {
    const dt = Math.min(now - last, 100); last = now;
    if (visible && state === 'run' && !mobile.matches) {
      t += dt;
      const p = clamp(t / RUN, 0, 1) * 100;
      setProgress(p);
      POS.forEach((x, i) => {
        if (p >= x - 1 && !steps[i].classList.contains('show')) {
          steps[i].classList.add('show');
          dots[i].classList.add('on');
          triggerGlow(i);
        }
      });
      if (t >= RUN) finish();
    }
    requestAnimationFrame(frame);
  })(last);
})();

/* ---------- resume popup: preview + download ---------- */
(function resumePopup() {
  const modal = $('#resumeModal'), frame = $('#resumeFrame'), openBtn = $('#resumeBtn'), closeBtn = $('.modal-x', modal);
  const file = CONFIG.resume;
  const nice = CONFIG.fullName.toLowerCase().split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join('-') + '-Resume.pdf';
  const dl = $('#resumeDownload'); dl.href = file; dl.setAttribute('download', nice);
  $('#resumeTab').href = file;
  function open() {
    if (!frame.getAttribute('src')) frame.src = file + '#view=FitH';
    modal.classList.add('open'); document.body.classList.add('modal-open'); closeBtn.focus();
  }
  function close() {
    modal.classList.remove('open'); document.body.classList.remove('modal-open'); openBtn.focus();
  }
  openBtn.addEventListener('click', open);
  openBtn.addEventListener('contextmenu', e => {
    e.preventDefault();
    e.stopPropagation();
    open();
  });
  $$('[data-close]', modal).forEach(el => el.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
})();
