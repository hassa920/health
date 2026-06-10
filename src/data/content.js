export const brand = {
  name: "SynovoLabsCare",
  tagline: "Science Meets Compassionate Care",
  domain: "synovolabscare.com",
  phone: "+44 7988582665",
  support: "+1 (888) 472-7360",
  email: "hello@synovolabscare.com",
  address: "1200 Innovation Drive, Suite 400, Austin, TX 78701",
};

export const navMenus = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services", desc: "Full revenue cycle overview" },
      { label: "Claims Processing", href: "/services/claims-processing", desc: "Clean claims, faster payments" },
      { label: "Denial Management", href: "/services/denial-management", desc: "Recover lost revenue" },
      { label: "Patient Billing", href: "/services/patient-billing", desc: "Statements & collections" },
      { label: "Revenue Analytics", href: "/services/revenue-analytics", desc: "Live dashboards & reports" },
    ],
  },
  {
    label: "Specialties",
    href: "/specialties",
    children: [
      { label: "All Specialties", href: "/specialties", desc: "Billing for every practice type" },
      { label: "Primary Care", href: "/specialties/primary-care", desc: "Family & internal medicine" },
      { label: "Surgery", href: "/specialties/surgery", desc: "Surgical billing expertise" },
      { label: "Cardiology", href: "/specialties/cardiology", desc: "Complex cardiac coding" },
      { label: "Orthopedics", href: "/specialties/orthopedics", desc: "MSK & surgical ortho" },
      { label: "Oncology", href: "/specialties/oncology", desc: "Chemo & cancer care billing" },
    ],
  },
  {
    label: "Resources",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog", desc: "Insights & industry updates" },
      { label: "Testimonials", href: "/testimonials", desc: "Stories from our partners" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "98.4%", label: "Clean Claim Rate" },
  { value: "32%", label: "Faster Collections" },
  { value: "450+", label: "Practices Nationwide" },
  { value: "15+", label: "Years of Experience" },
];

export const homeFeatures = [
  { title: "Claims That Clear Faster", text: "SynovoLabsCare submits clean claims the first time — cutting denials and accelerating your revenue cycle.", image: "/images/claims.jpg", href: "/services/claims-processing" },
  { title: "Denial Recovery Experts", text: "Our specialists appeal rejected claims aggressively so you recover revenue others leave behind.", image: "/images/denial.jpg", href: "/services/denial-management" },
  { title: "Live Revenue Dashboards", text: "Track collections, aging, and payer performance in real time with intuitive analytics.", image: "/images/analytics.jpg", href: "/services/revenue-analytics" },
  { title: "Dedicated Account Team", text: "Every SynovoLabsCare client gets a named billing manager who knows your practice inside and out.", image: "/images/services.jpg", href: "/contact" },
];

export const servicePages = {
  "claims-processing": {
    title: "Claims Processing",
    headline: "First-pass clean claims that get paid faster",
    intro: "SynovoLabsCare scrubs every claim before submission — verifying codes, modifiers, and payer rules so rejections never slow you down.",
    image: "/images/claims.jpg",
    points: ["Pre-submission claim scrubbing", "ICD-10, CPT & HCPCS validation", "Real-time eligibility checks", "ERA/EOB auto-posting", "Payer-specific rule engines"],
    benefits: ["Reduce denial rates by up to 40%", "Accelerate reimbursement cycles", "Free your staff from manual follow-up"],
  },
  "denial-management": {
    title: "Denial Management",
    headline: "Turn rejected claims into recovered revenue",
    intro: "Our denial specialists don't just resubmit — they analyze root causes, craft compelling appeals, and negotiate until you get paid.",
    image: "/images/denial.jpg",
    points: ["Denial trend analysis & reporting", "Automated appeal letter generation", "Payer escalation workflows", "Underpayment detection", "Contract variance audits"],
    benefits: ["Recover 85%+ of appealable denials", "Identify systemic billing gaps", "Strengthen payer relationships"],
  },
  "patient-billing": {
    title: "Patient Billing",
    headline: "Compassionate collections that protect your reputation",
    intro: "SynovoLabsCare delivers clear, branded patient statements with flexible payment options — improving collections without damaging trust.",
    image: "/images/patient-billing.jpg",
    points: ["Custom-branded statements", "Online payment portal", "Payment plan automation", "A/R aging follow-up", "Charity care workflows"],
    benefits: ["Increase patient collections 25%+", "Reduce billing-related complaints", "Improve patient satisfaction scores"],
  },
  "revenue-analytics": {
    title: "Revenue Analytics",
    headline: "See exactly where your money is — and isn't",
    intro: "Live dashboards built for practice managers and physicians. SynovoLabsCare turns complex revenue data into clear, actionable insights.",
    image: "/images/analytics.jpg",
    points: ["Real-time collection dashboards", "Payer mix & reimbursement analysis", "Provider productivity reports", "Denial rate benchmarking", "Monthly executive summaries"],
    benefits: ["Make data-driven staffing decisions", "Spot revenue leakage early", "Benchmark against specialty peers"],
  },
};

export const specialtyPages = {
  "primary-care": {
    title: "Primary Care Billing",
    headline: "Billing built for high-volume family & internal medicine",
    intro: "SynovoLabsCare understands the pace of primary care — wellness visits, chronic care management, and preventive coding done right.",
    image: "/images/hero.jpg",
    doctors: ["Family Medicine", "Internal Medicine", "Pediatrics", "Urgent Care"],
    points: ["AWV & chronic care management coding", "Immunization & preventive visit billing", "Same-day E/M + procedure bundling", "Medicare annual wellness workflows"],
  },
  surgery: {
    title: "Surgical Billing",
    headline: "Precision coding for the operating room",
    intro: "From pre-op to post-op, SynovoLabsCare handles surgical billing with the accuracy your ASC or hospital-affiliated practice demands.",
    image: "/images/services.jpg",
    doctors: ["General Surgery", "Vascular Surgery", "Ambulatory Surgery", "Hand Surgery"],
    points: ["Global period management", "Modifier 59 & unbundling rules", "Implant & supply charge capture", "Surgical assistant billing"],
  },
  cardiology: {
    title: "Cardiology Billing",
    headline: "Complex cardiac coding, simplified",
    intro: "EKGs, echocardiograms, catheterizations, and device implants — SynovoLabsCare codes cardiology procedures with specialist-level precision.",
    image: "/images/about.jpg",
    doctors: ["Interventional Cardiology", "Electrophysiology", "Heart Failure Specialists"],
    points: ["CPT coding for diagnostic & interventional procedures", "PACS integration for report linkage", "Device & supply billing", "Readmission penalty tracking"],
  },
  orthopedics: {
    title: "Orthopedics Billing",
    headline: "MSK billing that captures every procedure",
    intro: "Injections, arthroscopy, joint replacements, and fracture care — SynovoLabsCare ensures your ortho practice maximizes reimbursement.",
    image: "/images/billing.jpg",
    doctors: ["Sports Medicine", "Joint Replacement", "Spine", "Hand & Upper Extremity"],
    points: ["Injection & aspiration coding", "Surgical global period tracking", "DME & brace billing", "Workers comp & auto injury claims"],
  },
  oncology: {
    title: "Oncology Billing",
    headline: "Chemotherapy & cancer care revenue expertise",
    intro: "SynovoLabsCare navigates J-codes, NDC billing, and complex oncology fee schedules so your cancer center stays financially healthy.",
    image: "/images/oncology.jpg",
    doctors: ["Medical Oncology", "Radiation Oncology", "Hematology"],
    points: ["Chemotherapy J-code billing", "NDC unit calculation & verification", "Clinical trial billing separation", "Prior auth & step therapy tracking"],
  },
};

export const testimonials = [
  { name: "Dr. Elena Vasquez", role: "Endocrinologist · Miami, FL", quote: "SynovoLabsCare cut our denial rate in half within three months. They treat our revenue like their own.", image: "/images/team-1.jpg", rating: 5 },
  { name: "Dr. James Whitfield", role: "Family Medicine · Portland, OR", quote: "We haven't added billing staff since partnering with SynovoLabsCare. Their team is an extension of ours.", image: "/images/team-2.jpg", rating: 5 },
  { name: "Dr. Anita Sharma", role: "OB/GYN · Chicago, IL", quote: "Transparent reporting, responsive support, and real results. SynovoLabsCare is the partner we needed.", image: "/images/team-3.jpg", rating: 5 },
  { name: "Marcus Chen", role: "Practice Administrator · Seattle, WA", quote: "Our collections improved 28% in the first quarter. The SynovoLabsCare dashboard gives me complete visibility.", image: "/images/patient-billing.jpg", rating: 5 },
  { name: "Dr. Robert Hayes", role: "Orthopedic Surgeon · Denver, CO", quote: "Surgical billing is complex — SynovoLabsCare handles modifiers and global periods flawlessly.", image: "/images/billing.jpg", rating: 5 },
  { name: "Lisa Park", role: "RCM Director · Atlanta, GA", quote: "From onboarding to quarterly reviews, SynovoLabsCare delivers on every promise. Truly a science-meets-care approach.", image: "/images/contact.jpg", rating: 5 },
];

export const blogPosts = [
  {
    slug: "reduce-denial-rates-2026",
    title: "5 Proven Strategies to Reduce Denial Rates in 2026",
    excerpt: "Payer rules change constantly. SynovoLabsCare shares the top denial-prevention tactics our clients use to stay ahead.",
    image: "/images/blog-1.jpg",
    date: "May 28, 2026",
    author: "Marcus Delgado",
    category: "Revenue Cycle",
    readTime: "6 min",
  },
  {
    slug: "mips-reporting-guide",
    title: "MIPS Reporting Made Simple for Small Practices",
    excerpt: "Quality reporting shouldn't drain your resources. A practical guide from the SynovoLabsCare compliance team.",
    image: "/images/blog-2.jpg",
    date: "May 14, 2026",
    author: "Dr. Rachel Kim",
    category: "Compliance",
    readTime: "8 min",
  },
  {
    slug: "patient-collections-best-practices",
    title: "Patient Collections Without Damaging Trust",
    excerpt: "How SynovoLabsCare helps practices improve self-pay collections while keeping patient relationships intact.",
    image: "/images/blog-3.jpg",
    date: "April 30, 2026",
    author: "Sarah Okafor",
    category: "Patient Billing",
    readTime: "5 min",
  },
  {
    slug: "ai-medical-billing-future",
    title: "AI in Medical Billing: What Practices Need to Know",
    excerpt: "Artificial intelligence is transforming revenue cycle management. Here's how SynovoLabsCare is leading the shift.",
    image: "/images/analytics.jpg",
    date: "April 12, 2026",
    author: "SynovoLabsCare Team",
    category: "Innovation",
    readTime: "7 min",
  },
];

export const blogArticles = {
  "reduce-denial-rates-2026": {
    ...blogPosts[0],
    body: [
      "Denial rates are the silent revenue killer for medical practices. At SynovoLabsCare, we've helped hundreds of practices push their first-pass acceptance above 98% — and the strategies are repeatable.",
      "Start with front-end eligibility verification. Catching inactive coverage before the visit prevents a cascade of denials. SynovoLabsCare integrates real-time eligibility into your workflow so staff never skip this step.",
      "Invest in claim scrubbing that understands payer-specific edits. Generic scrubbers miss nuance; SynovoLabsCare's rule engine is updated weekly with the latest payer policies.",
      "Track denial trends by reason code, provider, and payer. Patterns reveal training gaps and contract issues long before they become crises.",
      "Finally, build an appeal culture. Every denial worth fighting should be fought — SynovoLabsCare's denial team recovers an average of 85% of appealable claims.",
    ],
  },
  "mips-reporting-guide": {
    ...blogPosts[1],
    body: [
      "The Merit-based Incentive Payment System (MIPS) continues to evolve, and small practices often feel overwhelmed. SynovoLabsCare simplifies the process with guided workflows and automated data capture.",
      "First, confirm your participation status each year. Exemptions change, and missing the deadline can cost thousands in penalties.",
      "Choose measures that align with your existing workflows. SynovoLabsCare maps your EHR data to MIPS quality measures automatically — no double documentation.",
      "Submit early. Late submissions risk errors under pressure. Our team reviews your attestation before the CMS deadline.",
      "Use your MIPS data strategically. Performance insights from SynovoLabsCare reports help you improve clinical outcomes and maximize incentives simultaneously.",
    ],
  },
  "patient-collections-best-practices": {
    ...blogPosts[2],
    body: [
      "High-deductible health plans shifted billions in costs to patients — but aggressive collections damage the provider-patient relationship. SynovoLabsCare balances both.",
      "Clear, jargon-free statements are the foundation. Patients who understand their bills pay faster. SynovoLabsCare designs branded statements with itemized, plain-language explanations.",
      "Offer flexible payment plans at the point of service and online. Automated plan management reduces staff burden and improves completion rates.",
      "Train front-desk staff on compassionate financial conversations. SynovoLabsCare provides scripts and tools that make these discussions easier.",
      "Measure satisfaction alongside collections. Our clients see collection rates rise 25%+ without increases in billing complaints.",
    ],
  },
  "ai-medical-billing-future": {
    ...blogPosts[3],
    body: [
      "Artificial intelligence isn't replacing billing teams — it's amplifying them. SynovoLabsCare integrates AI across coding suggestion, denial prediction, and revenue forecasting.",
      "AI-powered coding assistance flags missing modifiers and suggests codes based on documentation — reducing coder fatigue and error rates.",
      "Predictive denial scoring identifies claims likely to reject before submission, enabling proactive correction.",
      "Revenue forecasting models help practice administrators plan staffing and investments with confidence.",
      "SynovoLabsCare invests in HIPAA-compliant, physician-supervised AI that augments human expertise — because healthcare billing demands both precision and judgment.",
    ],
  },
};

export const team = [
  { name: "Dr. Rachel Kim", role: "Chief Medical Officer", image: "/images/team-1.jpg" },
  { name: "Marcus Delgado", role: "VP of Revenue Cycle", image: "/images/team-2.jpg" },
  { name: "Sarah Okafor", role: "Director of Client Success", image: "/images/team-3.jpg" },
];

export const values = [
  { title: "Transparency", text: "No hidden fees. You see every claim, every payment, every adjustment." },
  { title: "Precision", text: "Laboratory-grade accuracy applied to every code and every submission." },
  { title: "Partnership", text: "We succeed only when your practice thrives — that's our model." },
  { title: "Innovation", text: "Modern tools and AI-assisted workflows keep you ahead of payer rule changes." },
];

export const faqs = [
  { q: "How quickly can SynovoLabsCare onboard my practice?", a: "Most practices go live within 2–3 weeks. We handle EHR integration, payer enrollment, and staff training." },
  { q: "Do you work with my existing EHR?", a: "Yes. SynovoLabsCare integrates with all major EHR and practice management systems." },
  { q: "What does pricing look like?", a: "We offer percentage-based and flat-fee models. Contact SynovoLabsCare for a custom quote — no obligation." },
];

export const processSteps = [
  { step: "01", title: "Practice Audit", text: "Free review of your billing workflow, payer contracts, and denial patterns." },
  { step: "02", title: "Custom Onboarding", text: "SynovoLabsCare configures workflows around your specialty and EHR." },
  { step: "03", title: "Go Live & Monitor", text: "Claims flow through our team while you track revenue on your dashboard." },
  { step: "04", title: "Optimize & Grow", text: "Quarterly reviews identify new revenue opportunities." },
];
