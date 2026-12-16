// Detailed Portfolio Knowledge Base for MK // SEC-ASSISTANT
// Synced with knowledge.json and assets/Manjima_K_Resume.pdf so it works both offline (file://) and hosted.
window.MANJIMA_KNOWLEDGE = {
  profile: {
    name: 'Manjima K',
    role: 'Cyber Security Engineer',
    headline: 'Cyber Security Engineer specializing in VAPT, Red Teaming & ISO/CERT-In Compliance',
    location: 'Kochi, Kerala, India',
    experienceYears: '3+ years (since July 2023)',
    email: 'manjimasureshbabu@gmail.com',
    phone: '+91 95673 75366',
    linkedin: 'https://linkedin.com/in/manjimak',
    resumeUrl: 'assets/Manjima_K_Resume.pdf',
    availability: 'Open to Cyber Security Engineer, Penetration Tester, and VAPT Specialist roles.',
    summary:
      'Cyber Security Engineer based in Kochi, Kerala with 3+ years of hands-on experience in Vulnerability Assessment & Penetration Testing (VAPT) across web applications, mobile applications, REST APIs, and enterprise networks. Identified 150+ vulnerabilities, reduced exploitable risk by up to 55%, automated recurring scans with Python & Bash, and achieved 100% audit clearance across 4 ISO standards and CERT-In empanelled engagements.',
    metrics: [
      '3+ Years Experience (Jul 2023 – Present)',
      '150+ Vulnerabilities Identified',
      '4 ISO Standards Implemented (27001, 9001:2015, 20000-1, 27701)',
      '100% Audit Clearance Rate',
      'Up to 50–55% exploitable risk reduction & 70% compliance risk cut'
    ]
  },
  experience: [
    {
      role: 'Cyber Security Engineer',
      company: 'John & Smith (John & Smith Solutions)',
      location: 'Kochi, Kerala',
      period: 'Sep 2025 – Present',
      status: 'Current Role',
      highlights: [
        'End-to-end VAPT on 20+ web and mobile applications, reducing exploitable risk by 50%.',
        'Led CERT-In engagement assessments, technical documentation, and executive-level reporting.',
        'Maintained CERT-In empanelment compliance with 100% audit readiness.',
        'Prioritized findings using OWASP Top 10, OWASP WSTG, MITRE ATT&CK, and Cyber Kill Chain.',
        'Validated patch deployments with dev/infra teams, cutting recurring vulnerabilities by 30%.',
        'Automated recurring scanning and reporting with Python & Bash, cutting manual time by 20%.'
      ]
    },
    {
      role: 'Associate Cyber Security Test Engineer',
      company: 'John & Smith (John & Smith Solutions)',
      location: 'Kozhikode, Kerala',
      period: 'Sep 2024 – Sep 2025',
      status: 'Completed',
      highlights: [
        'Detailed VAPT on 15+ web applications and networks, reducing attack surface by 45%.',
        'Real-world red team simulations bypassing controls and lifting overall security posture by 55%.',
        'CERT-In empanelment assessments across web apps and Linux environments.',
        'Led ISO 27001, ISO 9001, ISO 20000-1 & ISO 27701 implementation — 100% audit clearance and 70% less compliance risk.',
        'Network security audits (firewalls, endpoints, segmentation) reducing unauthorized access attempts by 60%.',
        'Documented & tracked remediation of 100+ vulnerabilities.'
      ]
    },
    {
      role: 'Cyber Security Analyst',
      company: 'TechByHeart',
      location: 'Kochi, India',
      period: 'Jul 2023 – Aug 2024',
      status: 'Completed',
      highlights: [
        'Penetration testing on networks, web apps, and internal systems across 10+ client environments.',
        'Risk reports and actionable remediation improving client security posture by 40%.',
        'Manual exploitation and false-positive triage across automated & manual scans.',
        'Authenticated & unauthenticated internal pentests uncovering privilege escalation and lateral movement paths.',
        'Endpoint & network hardening cutting repeat vulnerability findings by 35%.'
      ]
    }
  ],
  skills: [
    {
      category: 'VAPT & Offensive Security',
      level: 'Expert',
      tools: ['Burp Suite', 'OWASP ZAP', 'Nmap', 'Nessus', 'OpenVAS', 'Metasploit', 'Acunetix', 'Postman', 'MobSF', 'Genymotion', 'JMeter', 'SonarQube', 'Amass', 'Subfinder', 'Gobuster', 'Red Teaming', 'Vulnerability Management']
    },
    {
      category: 'Compliance & Regulatory Standards',
      level: 'Expert',
      tools: ['ISO/IEC 27001', 'ISO/IEC 27002', 'ISO 9001:2015', 'ISO/IEC 20000-1:2018', 'ISO/IEC 27701:2019', 'NIST CSF', 'PCI-DSS', 'GDPR', 'CERT-In Guidelines', 'RBI Guidelines']
    },
    {
      category: 'Network Security',
      level: 'Advanced',
      tools: ['Firewalls', 'Network Segmentation', 'TCP/IP', 'OSI Model', 'VPN', 'Secure Remote Access', 'Endpoint Hardening']
    },
    {
      category: 'Identity & Access Management (IAM)',
      level: 'Advanced',
      tools: ['Access Control Review', 'Authentication & Authorization Testing', 'RBAC', 'Privilege Validation']
    },
    {
      category: 'Security Concepts & Frameworks',
      level: 'Advanced',
      tools: ['MITRE ATT&CK', 'Cyber Kill Chain', 'OWASP Top 10', 'OWASP WSTG', 'SAST', 'DAST', 'Zero Trust Principles', 'Risk Management', 'Threat Analysis', 'Secure SDLC']
    },
    {
      category: 'Operating Systems & Platforms',
      level: 'Advanced',
      tools: ['Windows', 'Linux', 'Kali Linux', 'macOS', 'VMware', 'VirtualBox']
    },
    {
      category: 'Cloud & Container Security',
      level: 'Familiar',
      tools: ['AWS IAM', 'Security Groups', 'Docker', 'Container Security', 'Cloud Security Fundamentals']
    },
    {
      category: 'Scripting & Automation',
      level: 'Familiar',
      tools: ['Python', 'Bash', 'HTML', 'C', 'C++']
    },
    {
      category: 'Security Operations & SIEM',
      level: 'Others / Familiar',
      tools: ['Splunk', 'ELK Stack (Elasticsearch, Logstash, Kibana)', 'Wazuh', 'SIEM Log Analysis', 'Security Monitoring']
    }
  ],
  methodology: [
    { step: '01 Recon', desc: 'Map assets, endpoints, tech stack, and entry points (Amass, Subfinder, Nmap, Gobuster).' },
    { step: '02 Exploit', desc: 'Manual & automated testing (Burp Suite, ZAP, Metasploit, MobSF) to prove real exploitability.' },
    { step: '03 Validate', desc: 'Triage false positives, prove real-world impact, and prioritize via OWASP & MITRE ATT&CK.' },
    { step: '04 Report & Retest', desc: 'Executive & developer remediation reports plus patch retesting to confirm closure.' }
  ],
  projects: [
    {
      title: 'Web & Mobile Application VAPT (Education, Healthcare, Banking)',
      role: 'Penetration Tester / Security Analyst',
      summary: 'Identified and remediated 150+ vulnerabilities across web, mobile, and REST APIs (SQLi, XSS, Broken Access Control, IDOR, Auth Bypass, business-logic flaws). Improved posture by 50–60% and delivered reports aligned with RBI guidelines & Secure SDLC.',
      tools: ['Burp Suite', 'Nmap', 'OWASP ZAP', 'Nessus', 'Postman', 'Metasploit', 'MobSF', 'Genymotion', 'SonarQube', 'Acunetix']
    },
    {
      title: 'Security Compliance & Audit Implementation (ISO / CERT-In)',
      role: 'Compliance & Security Analyst',
      summary: 'Implemented ISO/IEC 27001, ISO 9001:2015, ISO/IEC 20000-1 & ISO/IEC 27701 with 100% audit clearance, cutting compliance risk by 70% and reducing unauthorized access attempts by 60% via firewall/endpoint/segmentation reviews.',
      tools: ['ISO/IEC 27001', 'ISO 9001:2015', 'ISO/IEC 20000-1', 'ISO/IEC 27701', 'NIST CSF', 'CIS Controls']
    }
  ],
  certifications: [
    'Certified Ethical Hacker v12 (CEH) — offensive security & ethical hacking methodology',
    'Certified SOC Analyst (CSA) — SOC operations, SIEM triage & threat detection',
    'Lead Auditor — ISO 9001:2015, ISO/IEC 27701:2019, ISO/IEC 20000-1:2018',
    'Ethical Hacker (Cisco) — network & application penetration fundamentals',
    'NSE1 — Information Security Awareness (Fortinet) — threat landscape & network security',
    'CSI Certified Linux Investigator — Linux digital forensics & investigation'
  ],
  education: [
    'Bachelor of Computer Applications (BCA) — JAIN University (Deemed-to-be University)',
    'Diploma in Computer Engineering — State Board of Technical Education, Kerala'
  ],
  faqs: [
    {
      keywords: ['who', 'about', 'manjima', 'introduce', 'intro', 'summary', 'profile', 'background', 'engineer'],
      answer:
        'Manjima K is a Cyber Security Engineer based in Kochi, Kerala with 3+ years of experience (since July 2023) specializing in Vulnerability Assessment & Penetration Testing (VAPT), red teaming, and ISO/CERT-In compliance. She has identified 150+ critical vulnerabilities, cut exploitable risk by up to 55%, and delivered 100% audit clearance across 4 ISO standards.'
    },
    {
      keywords: ['work', 'experience', 'job', 'company', 'career', 'john', 'smith', 'nexavault', 'techbyheart', 'current', 'kochi', 'kozhikode', 'years', 'present'],
      answer:
        'Manjima has 3+ years of progressive cybersecurity experience:\n• Sep 2025 – Present | Cyber Security Engineer @ John & Smith (Kochi): VAPT on 20+ web & mobile apps (50% risk cut), CERT-In engagements (100% readiness), Python/Bash automation (20% faster scans), 30% fewer recurring flaws.\n• Sep 2024 – Sep 2025 | Associate Cyber Security Test Engineer @ John & Smith (Kozhikode): 15+ web/network VAPT (45% attack surface cut), red teaming (+55% posture), 4 ISO standards (100% audit clear, 70% less compliance risk), 60% fewer unauthorized access attempts.\n• Jul 2023 – Aug 2024 | Cyber Security Analyst @ TechByHeart (Kochi): Pentesting across 10+ client environments (+40% posture), privilege escalation & lateral movement testing, 35% fewer repeat findings.'
    },
    {
      keywords: ['skill', 'tool', 'stack', 'burp', 'nmap', 'nessus', 'metasploit', 'owasp', 'zap', 'mobsf', 'python', 'bash', 'splunk', 'elk', 'wazuh', 'siem', 'aws', 'docker', 'kali', 'linux', 'mitre', 'api', 'mobile', 'web', 'red team', 'pentest', 'vapt', 'iam', 'rbac', 'network'],
      answer:
        'Manjima’s technical toolkit spans 9 core domains:\n• VAPT (Expert): Burp Suite, OWASP ZAP, Nmap, Nessus, OpenVAS, Metasploit, Acunetix, Postman, MobSF, Genymotion, JMeter, SonarQube, Amass, Subfinder, Gobuster, Red Teaming.\n• Compliance (Expert): ISO/IEC 27001, 27002, 27701, 20000-1, 9001:2015, NIST CSF, PCI-DSS, GDPR, CERT-In & RBI Guidelines.\n• Network & IAM (Advanced): Firewalls, Segmentation, TCP/IP, VPN, RBAC, Auth Testing, Privilege Validation.\n• Concepts & OS (Advanced): OWASP Top 10, WSTG, MITRE ATT&CK, Cyber Kill Chain, SAST/DAST, Zero Trust, Kali Linux, Windows, macOS, VMware.\n• Scripting, Cloud & SIEM (Familiar): Python, Bash, C/C++, AWS IAM, Security Groups, Docker, Splunk, ELK Stack, Wazuh.'
    },
    {
      keywords: ['project', 'work', 'sector', 'banking', 'healthcare', 'education', 'achievement', 'kpi', 'sqli', 'xss', 'idor', 'rbi', 'audit'],
      answer:
        'Her key showcased work includes:\n1. Web & Mobile Application VAPT (Education, Healthcare, Banking): Tested web, mobile, and REST API layers for SQLi, XSS, Broken Access Control, IDOR, and Auth Bypass — finding 150+ issues, lifting security posture by 50–60%, and aligning reports with RBI & Secure SDLC.\n2. Security Compliance & Audit Implementation (ISO / CERT-In): Led implementation of ISO 27001, 9001:2015, 20000-1 & 27701 plus firewall/endpoint audits — achieving 100% audit clearance, 70% compliance risk reduction, and 60% fewer unauthorized access attempts.'
    },
    {
      keywords: ['methodology', 'process', 'approach', 'steps', 'how', 'recon', 'exploit', 'validate', 'retest', 'report'],
      answer:
        'Her VAPT engagement methodology follows 4 stages:\n1. Recon — Map assets, endpoints, tech stack & entry points.\n2. Exploit — Combine manual & automated testing to prove real exploitability.\n3. Validate — Triage false positives, prove business impact, rank risk via OWASP/MITRE ATT&CK.\n4. Report & Retest — Provide actionable dev & executive remediation steps, then retest patches to verify closure.'
    },
    {
      keywords: ['cert', 'certificate', 'certification', 'ceh', 'csa', 'auditor', 'cisco', 'fortinet', 'nse1', 'linux', 'credential'],
      answer:
        'Manjima holds 6 cybersecurity certifications:\n• Certified Ethical Hacker v12 (CEH)\n• Certified SOC Analyst (CSA)\n• Lead Auditor — ISO 9001:2015, ISO/IEC 27701:2019, ISO/IEC 20000-1:2018\n• Ethical Hacker (Cisco)\n• NSE1 — Information Security Awareness (Fortinet)\n• CSI Certified Linux Investigator'
    },
    {
      keywords: ['edu', 'education', 'degree', 'college', 'university', 'bca', 'diploma', 'jain', 'kerala', 'study', 'qualification'],
      answer:
        'Manjima’s academic background:\n• Bachelor of Computer Applications (BCA) — JAIN University (Deemed-to-be University)\n• Diploma in Computer Engineering — State Board of Technical Education, Kerala'
    },
    {
      keywords: ['contact', 'hire', 'email', 'gmail', 'linkedin', 'phone', 'call', 'number', 'resume', 'cv', 'download', 'reach', 'connect', 'location', 'where', 'available', 'availability', 'open'],
      answer:
        'You can reach Manjima K directly:\n• Email: manjimasureshbabu@gmail.com\n• Phone: +91 95673 75366\n• LinkedIn: linkedin.com/in/manjimak\n• Location: Kochi, Kerala, India\n• Resume: Click "Download Resume" in the header or Contact section (assets/Manjima_K_Resume.pdf).\nShe is open to Cyber Security Engineer, Penetration Tester, and VAPT Specialist roles.'
    },
    {
      keywords: ['iso', '27001', '9001', '20000', '27701', 'cert-in', 'certin', 'compliance', 'gdpr', 'pci', 'nist', 'framework'],
      answer:
        'Manjima is an ISO Lead Auditor (9001:2015, 27701:2019, 20000-1:2018) with hands-on implementation across ISO/IEC 27001, 9001:2015, 20000-1 & 27701 plus CERT-In empanelment assessments, NIST CSF, PCI-DSS, GDPR, and RBI guidelines — sustaining a 100% audit clearance rate and 70% compliance risk reduction.'
    },
    {
      keywords: ['hire', 'why', 'strength', 'impact', 'achievement', 'best', 'standout', 'value'],
      answer:
        'Why teams hire Manjima K:\n• Proven offensive impact: 150+ vulnerabilities identified across 35+ apps & 10+ enterprise environments, cutting exploitable risk by up to 55%.\n• Audit & compliance depth: 100% audit clearance across 4 ISO standards & CERT-In empanelment engagements.\n• Engineering efficiency: Automates scanning/reporting with Python & Bash (20% time saved) and works closely with developers so fixes actually hold.'
    }
  ]
};
