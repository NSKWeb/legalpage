export interface LegalSiteInfo {
  /* ---- common: used on every page ---- */
  siteName: string;
  websiteUrl: string;
  companyName: string;
  contactEmail: string;
  effectiveDate: string;
  jurisdiction: string;
  /* ---- Privacy Policy ---- */
  dataCategories: string;
  dataRetention: string;
  /* ---- Terms of Service + EULA ---- */
  mainServices: string;
  accountRequired: string;
  minAge: string;
  /* ---- Cookie Policy ---- */
  cookieCategories: string;
  /* ---- Refund Policy ---- */
  refundWindow: string;
  refundMethod: string;
  refundConditions: string;
  supportEmail: string;
  /* ---- About Us ---- */
  serviceDescription: string;
  aboutText: string;
  teamText: string;
  missionText: string;
  foundedYear: string;
  /* ---- Contact Us ---- */
  responseTime: string;
  /* ---- Advertising Disclosure ---- */
  adNetworks: string;
  affiliatePrograms: string;
  hasAffiliateLinks: string;
  /* ---- DMCA ---- */
  dmcaAgentEmail: string;
  dmcaAgentName: string;
  /* ---- Accessibility ---- */
  accessibilityStandard: string;
  knownLimitations: string;
  /* ---- Do Not Sell or Share ---- */
  privacyRightsEmail: string;
}

export const DEFAULT_LEGAL_INFO: LegalSiteInfo = {
  /* common */
  siteName: "YourSite",
  websiteUrl: "https://yoursite.com",
  companyName: "YourSite",
  contactEmail: "support@yoursite.com",
  effectiveDate: new Date().toISOString().slice(0, 10),
  jurisdiction: "India",
  /* Privacy */
  dataCategories:
    "account information you provide when you sign up (such as your name and email address); content you submit through the service (such as files, messages or form entries); basic technical data automatically logged by our hosting provider (IP address, browser and device type, pages visited) for security and reliability; and preferences stored locally in your browser (such as theme or language settings)",
  dataRetention:
    "We keep personal information only as long as needed to provide the service and meet legal obligations, after which it is deleted or anonymised.",
  /* Terms / EULA */
  mainServices: "access the features, content and tools offered on our website",
  accountRequired: "If the service offers accounts, you are responsible for keeping your credentials secure and for activity under your account.",
  minAge: "13",
  /* Cookie */
  cookieCategories:
    "Strictly necessary cookies — required for the site to work (security, load balancing, remembering choices you made during a visit). The site may not function without these. | Preference storage — settings such as theme or language, stored in your browser. | Analytics cookies — aggregated statistics that help us understand which features are used so we can improve them. | Advertising cookies — set by Google AdSense and other ad partners to serve and measure ads, control frequency, and (where you consent) personalise advertising based on your interests and prior visits to this and other sites.",
  /* Refund */
  refundWindow: "30 days",
  refundMethod: "the original payment method",
  refundConditions:
    "The charge was made in error or duplicated. | You cancel within the stated window and did not materially use the paid features. | The service was unavailable or defective in a way we cannot fix.",
  supportEmail: "support@yoursite.com",
  /* About */
  serviceDescription: "an online service available through our website",
  aboutText:
    "YourSite started with a simple idea: make life on the web a little easier. What began as a small side project has grown into a service used by people every day. We care about keeping things fast, honest and easy to use — no dark patterns, no confusing fine print.",
  teamText:
    "YourSite is built and maintained by a small independent team. There is no big corporation behind it — just people who care about shipping useful things and treating users fairly.",
  missionText:
    "To build simple, honest tools and content that respect people's time and privacy — and to keep improving based on real feedback from the people who use them.",
  foundedYear: "",
  /* Contact */
  responseTime: "within a few business days",
  /* Advertising */
  adNetworks: "Google AdSense and other advertising networks",
  affiliatePrograms: "affiliate programmes we participate in",
  hasAffiliateLinks: "yes",
  /* DMCA */
  dmcaAgentEmail: "support@yoursite.com",
  dmcaAgentName: "",
  /* Accessibility */
  accessibilityStandard: "WCAG 2.1 Level AA",
  knownLimitations:
    "some content (for example third-party embedded material or user-generated content) may not yet be fully accessible. We document known issues here as we find them and prioritise fixes by impact.",
  /* Do Not Sell */
  privacyRightsEmail: "support@yoursite.com",
};

/** Fields shown for every page type (site identity + primary contact). */
export const COMMON_FIELDS: (keyof LegalSiteInfo)[] = [
  "siteName", "websiteUrl", "companyName", "contactEmail", "effectiveDate", "jurisdiction",
];

/**
 * Fields specific to each page type. Keyed by doc slug — the generator form
 * shows COMMON_FIELDS plus the active page's fields, so e.g. DMCA agent
 * details only appear (and only apply) on the DMCA page.
 */
export const DOC_FIELDS: Record<string, (keyof LegalSiteInfo)[]> = {
  "privacy-policy": ["dataCategories", "dataRetention"],
  "terms-of-service": ["mainServices", "accountRequired", "minAge"],
  "cookie-policy": ["cookieCategories"],
  "disclaimer": [],
  "refund-policy": ["refundWindow", "refundMethod", "refundConditions", "supportEmail"],
  "eula": ["mainServices", "accountRequired"],
  "about-us": ["serviceDescription", "aboutText", "missionText", "teamText", "foundedYear"],
  "contact-us": ["supportEmail", "responseTime"],
  "advertising-disclosure": ["adNetworks", "affiliatePrograms", "hasAffiliateLinks"],
  "dmca": ["dmcaAgentName", "dmcaAgentEmail"],
  "accessibility": ["accessibilityStandard", "knownLimitations"],
  "do-not-sell": ["privacyRightsEmail"],
};

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDoc {
  slug: string;
  number: string;
  title: string;
  icon: string;
  short: string;
  sections: LegalSection[];
}

export function buildLegalDocs(d: LegalSiteInfo): LegalDoc[] {
  const date = new Date(d.effectiveDate || Date.now()).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
  const name = d.siteName || "our website";
  const url = d.websiteUrl || "this website";
  const email = d.contactEmail || "our contact email";
  const company = d.companyName || name;
  const jur = d.jurisdiction || "India";

  return [
    {
      slug: "privacy-policy",
      number: "01",
      title: "Privacy Policy",
      icon: "🔒",
      short: "Data collection, usage, cookies, third parties, user rights",
      sections: [
        { heading: "Introduction", paragraphs: [
          `Welcome to ${name} (${url}). ${name} is ${d.serviceDescription}. This Privacy Policy explains what information we collect, how we use it, and the choices you have. By using ${name}, you agree to this policy.`,
        ]},
        { heading: "Information we collect", paragraphs: [
          "We collect only the information needed to run the service well. The categories of personal information we collect are:",
        ], bullets: (d.dataCategories || "").split("|").map((s) => s.trim()).filter(Boolean).map((s) => (s.endsWith(".") ? s : `${s}.`))},
        { heading: "How we use information", paragraphs: [
          "We use your information to provide and improve the service, to communicate with you about your account or enquiries, to prevent abuse and fraud, and to comply with legal obligations. We do not sell your personal information.",
        ]},
        { heading: "Cookies", paragraphs: [
          "We use cookies sparingly — some are strictly necessary for the site to function, others (where used) help us understand aggregate usage. You can control cookies through your browser settings; see our Cookie Policy for details.",
        ]},
        { heading: "Third parties", paragraphs: [
          `We rely on a small number of third-party services to run ${name} — for example our hosting provider and standard analytics. These providers process data only as instructed by us and under their own privacy policies. We do not share your personal information for their marketing purposes.`,
        ]},
        { heading: "Advertising and Google AdSense", paragraphs: [
          `${name} uses Google AdSense to display advertisements. Third-party vendors, including Google and other advertising networks, use tracking technologies such as cookies and similar identifiers to serve ads, manage frequency, and measure performance. These may include personalised ads based on your visits to this and other websites.`,
        ], bullets: [
          "You may opt out of personalised advertising via Google Ads Settings (adssettings.google.com) or by visiting aboutads.info / youronlinechoices.com.",
          "Where required (EEA/UK and applicable US states), ads are served only after your consent through a certified Consent Management Platform (CMP) implementing the IAB Transparency and Consent Framework (TCF) v2 or recognised opt-out signals such as Global Privacy Control (GPC).",
          "California residents: see our Do Not Sell or Share page to opt out of sale/sharing for cross-context behavioural advertising.",
          "We do not allow advertisers to collect sensitive personal data categories (such as health, financial or precise location) for personalised advertising on this site.",
        ]},
        { heading: "Affiliate links", paragraphs: [
          "Some outbound links may be affiliate links. If you click and buy, we may earn a commission at no extra cost to you. Affiliate partners may use cookies to attribute referrals. Links are never disguised favours — see our Advertising Disclosure for details.",
        ]},
        { heading: "Data retention and security", paragraphs: [
          `${d.dataRetention} We use reasonable technical and organisational measures to protect your information, but no method of transmission over the internet is completely secure.`,
        ]},
        { heading: "Your rights", paragraphs: [
          "Depending on where you live, you may have rights to access, correct, export or delete your personal information, and to object to or restrict certain processing. Contact us at the email below to exercise these rights; we will respond within a reasonable time. You also have the right to complain to your local data-protection authority.",
        ]},
        { heading: "Children's privacy", paragraphs: [
          `${name} is a general-audience service and is not directed at children under ${d.minAge || "13"} (or the minimum age in your country). We do not knowingly collect personal information from children. If you believe a child has provided us information, contact us and we will delete it.`,
        ]},
        { heading: "Changes to this policy", paragraphs: [
          `We may update this Privacy Policy from time to time. Material changes will be posted on this page with a revised effective date. Last updated: ${date}.`,
        ]},
        { heading: "Contact us", paragraphs: [
          `Questions about this policy? Email ${company} at ${email}.`,
        ]},
      ],
    },
    {
      slug: "terms-of-service",
      number: "02",
      title: "Terms of Service",
      icon: "📜",
      short: "Acceptance, usage rules, IP, liability, termination",
      sections: [
        { heading: "Acceptance of terms", paragraphs: [
          `By accessing or using ${name} (${url}), you agree to these Terms of Service. If you do not agree, please do not use the service. We may update these terms from time to time; continued use after changes means you accept the updated terms.`,
        ]},
        { heading: "Description of the service", paragraphs: [
          `${name} lets you ${d.mainServices}. The service may be free or offered under paid plans, as described on the website.`,
        ]},
        { heading: "Acceptable use", paragraphs: [
          "When using the service you agree not to:",
        ], bullets: [
          "Use the service for any unlawful purpose, or submit content you do not have the right to use.",
          "Attempt to disrupt, overload or reverse-engineer the service, or probe for vulnerabilities without authorisation.",
          "Interfere with other users' enjoyment of the service, or misrepresent your identity or affiliation.",
          "Circumvent any technical limits, paywalls or security features of the service.",
        ]},
        { heading: "Intellectual property", paragraphs: [
          `The ${name} name, logo, design and content (excluding content you submit) belong to ${company} or its licensors and are protected by intellectual-property laws. You keep ownership of the content you submit; by submitting it you grant us the limited licence needed to operate the service.`,
        ]},
        { heading: "Accounts and responsibility", paragraphs: [
          `${d.accountRequired} Notify us immediately of unauthorised use. You are responsible for content you submit and for ensuring you have the legal right to submit it. The service is intended for users aged ${d.minAge || "13"} and over; if you are below that age, please do not use the service without a parent or guardian's involvement.`,
        ]},
        { heading: "No warranty", paragraphs: [
          `The service is provided "as is" and "as available" without warranties of any kind, express or implied, including accuracy, reliability or fitness for a particular purpose.`,
        ]},
        { heading: "Limitation of liability", paragraphs: [
          `To the maximum extent permitted by law, ${company} will not be liable for any indirect, incidental, special or consequential damages arising from your use of — or inability to use — the service. Liability is limited to the amount you paid us for the service in the preceding three months.`,
        ]},
        { heading: "Termination", paragraphs: [
          "We may suspend or terminate access at any time for conduct that violates these terms or harms the service or other users. You may stop using the service at any time. Sections covering intellectual property, disclaimers and liability survive termination.",
        ]},
        { heading: "Governing law", paragraphs: [
          `These terms are governed by the laws of ${jur}, without regard to conflict-of-law rules. Disputes are subject to the exclusive jurisdiction of the courts of ${jur}.`,
        ]},
        { heading: "Contact", paragraphs: [
          `Questions about these terms? Contact ${company} at ${email}. Last updated: ${date}.`,
        ]},
      ],
    },
    {
      slug: "cookie-policy",
      number: "03",
      title: "Cookie Policy",
      icon: "🍪",
      short: "Cookie types, consent, and how to manage them",
      sections: [
        { heading: "What cookies are", paragraphs: [
          "Cookies are small text files stored on your device by your browser when you visit a website. They let sites remember you and understand how the site is used. Similar technologies, such as local storage, work in much the same way.",
        ]},
        { heading: "How we use cookies", paragraphs: [
          `We use the following categories on ${name}:`,
        ], bullets: (d.cookieCategories || "").split("|").map((s) => s.trim()).filter(Boolean)},
        { heading: "Consent and your choices", paragraphs: [
          "Where cookies are not strictly necessary, we ask for consent before setting them — for visitors in the EEA/UK through a Google-certified CMP (IAB TCF v2), and we honour Global Privacy Control (GPC) and other recognised opt-out signals for sale/shareopt-outs (including California). You can change privacy choices by clearing cookies, adjusting browser settings, or using the opt-outs in our Advertising Disclosure. Withdrawing consent does not affect the lawfulness of prior processing.",
        ]},
        { heading: "Third-party cookies", paragraphs: [
          "Some third-party services we rely on (such as our hosting provider and analytics tools) may set their own cookies. We do not control those cookies; please review the relevant provider's policy for details.",
        ]},
        { heading: "Managing cookies", paragraphs: [
          "You can block or delete cookies at any time through your browser settings (usually under Preferences or Privacy). Blocking strictly necessary cookies may prevent parts of the site from working. Your consent choices will be honoured on its next visit.",
        ]},
        { heading: "Changes", paragraphs: [
          `We may update this Cookie Policy as our use of cookies changes. Last updated: ${date}. Questions? Email ${email}.`,
        ]},
      ],
    },
    {
      slug: "disclaimer",
      number: "04",
      title: "Disclaimer",
      icon: "⚠️",
      short: "General liability, accuracy, and external-link notices",
      sections: [
        { heading: "General information", paragraphs: [
          `The information provided by ${name} (${url}) is for general guidance only. While we work to keep content accurate and up to date, we make no representations or warranties about completeness, accuracy or suitability.`,
        ]},
        { heading: "Professional advice", paragraphs: [
          "Nothing on this site constitutes legal, financial, medical or other professional advice. Always seek advice from qualified professionals for your specific situation before acting.",
        ]},
        { heading: "External links", paragraphs: [
          `${name} may link to external websites. We are not responsible for their content, products or privacy practices, and a link does not imply endorsement. Please review the policies of any external site you visit.`,
        ]},
        { heading: "Use at your own risk", paragraphs: [
          "Your use of the site and reliance on any information is solely at your own risk. To the extent permitted by law, we disclaim liability for any loss or damage arising from use of this site.",
        ]},
        { heading: "Trademarks", paragraphs: [
          `All trademarks, logos and product names referenced on ${name} belong to their respective owners. Use is for identification only and does not imply affiliation or endorsement.`,
        ]},
        { heading: "Contact", paragraphs: [
          `Questions about this disclaimer? Email ${email}. Last updated: ${date}.`,
        ]},
      ],
    },
    {
      slug: "refund-policy",
      number: "05",
      title: "Refund Policy",
      icon: "💳",
      short: "Eligibility, timeframes, and refund process",
      sections: [
        { heading: "Our approach", paragraphs: [
          `${name} aims to be fair and transparent. This policy explains when refunds are available and how to request one. Statutory consumer rights in your country are not affected by this policy.`,
        ]},
        { heading: "Eligibility", paragraphs: [
          `You may request a full refund within ${d.refundWindow} of purchase if:`,
        ], bullets: (d.refundConditions || "").split("|").map((s) => s.trim()).filter(Boolean).map((s) => (s.endsWith(".") ? s : `${s}.`))},
        { heading: "Non-refundable cases", paragraphs: [
          "Charges outside the eligibility window, and fees caused by your own misuse of the service, may not be refundable. Partial-period usage may be taken into account where permitted by law.",
        ]},
        { heading: "How to request a refund", paragraphs: [
          `Email ${d.supportEmail} with your account email and billing details. We will confirm receipt within a few business days and, if approved, refund via ${d.refundMethod || "the original payment method"}. Depending on your payment provider, credit may take 5–10 business days to appear.`,
        ]},
        { heading: "Cancellations", paragraphs: [
          "You can cancel any subscription at any time from your account settings or by emailing us. Cancellation stops future charges; access continues until the end of the paid period.",
        ]},
        { heading: "Changes", paragraphs: [
          `We may update this policy from time to time. Last updated: ${date}. Questions? Email ${d.supportEmail}.`,
        ]},
      ],
    },
    {
      slug: "eula",
      number: "06",
      title: "EULA",
      icon: "💿",
      short: "License grant, restrictions, and warranty terms",
      sections: [
        { heading: "End User License Agreement", paragraphs: [
          `This End User License Agreement ("EULA") is a legal agreement between you and ${company} for the use of ${name} (the "Software"/service) accessed at ${url}. By using the service you agree to be bound by this EULA.`,
        ]},
        { heading: "License grant", paragraphs: [
          `We grant you a personal, non-exclusive, non-transferable, revocable licence to access and use ${name} for your own purposes, subject to these terms. The service is licensed, not sold.`,
        ]},
        { heading: "Restrictions", paragraphs: [
          "You may not:",
        ], bullets: [
          "Copy, redistribute or resell the service or substantial parts of it, except where open-source licences expressly permit it.",
          "Reverse-engineer or attempt to extract source code, except where such restrictions are prohibited by law.",
          "Use the service for any unlawful purpose or to infringe the rights of others.",
          "Remove or alter any proprietary notices on the service.",
        ]},
        { heading: "Ownership", paragraphs: [
          `${company} and its licensors retain all right, title and interest in and to ${name}, including all intellectual-property rights. No rights are granted other than those expressly stated here. Where components are released under open-source licences, those licences govern those components.`,
        ]},
        { heading: "Limited warranty", paragraphs: [
          `The service is provided "as is" without warranty of any kind. To the maximum extent permitted by law, we disclaim all implied warranties, including merchantability and fitness for a particular purpose. Some jurisdictions do not allow exclusions of implied warranties, so parts of this section may not apply to you.`,
        ]},
        { heading: "Limitation of liability", paragraphs: [
          `In no event will ${company} be liable for any indirect, incidental, special or consequential damages arising from use of the service, even if advised of the possibility. Liability is limited to the amount you paid for the service in the preceding three months.`,
        ]},
        { heading: "Termination", paragraphs: [
          "This licence is effective until terminated. It terminates automatically if you breach its terms, upon which you must stop using the service.",
        ]},
        { heading: "Governing law", paragraphs: [
          `This EULA is governed by the laws of ${jur}. Last updated: ${date}. Questions? Email ${email}.`,
        ]},
      ],
    },
    {
      slug: "about-us",
      number: "07",
      title: "About Us",
      icon: "🏢",
      short: "Company story, mission, and team intro",
      sections: [
        { heading: "Our story", paragraphs: [
          d.aboutText,
          ...(d.foundedYear ? [`Founded in ${d.foundedYear}, ${name} has been ${d.serviceDescription} ever since.`] : []),
          `You can find us at ${url} — thanks for stopping by.`,
        ]},
        { heading: "Our mission", paragraphs: [
          d.missionText,
        ]},
        { heading: "How we work", paragraphs: [
          "We keep things lean: useful features, clear communication, and no dark patterns. If something on the site is confusing, we would rather hear about it and fix it.",
        ], bullets: [
          "User-first — we design for clarity, not engagement tricks.",
          "Transparent — policies written in plain language.",
          "Independent — decisions made by the team, not advertisers.",
        ]},
        { heading: "The team", paragraphs: [
          d.teamText,
        ]},
        { heading: "Get in touch", paragraphs: [
          `Questions, ideas or feedback? We would love to hear from you at ${email}.`,
        ]},
      ],
    },
    {
      slug: "contact-us",
      number: "08",
      title: "Contact Us",
      icon: "✉️",
      short: "Reach us — support, privacy and general enquiries",
      sections: [
        { heading: "We would love to hear from you", paragraphs: [
          `Questions about ${name}, support requests, privacy concerns or just feedback — the fastest way to reach us is by email. Most messages get a reply ${d.responseTime || "within a few business days"}.`,
        ]},
        { heading: "Contact details", paragraphs: [
          `You can reach ${company} at:`,
        ], bullets: [
          `General & support: ${d.supportEmail}`,
          `Privacy & legal: ${email}`,
          `Website: ${url}`,
        ]},
        { heading: "Before you write", paragraphs: [
          "Please include a clear subject line and enough detail for us to help (for example, what you were trying to do and what happened). Please do not send passwords or sensitive personal documents by email.",
        ]},
        { heading: "Response times", paragraphs: [
          `We are a small team and read every message carefully. We aim to reply ${d.responseTime || "within a few business days"}. Replies may take a little longer during busy periods — thank you for your patience.`,
        ]},
      ],
    },
    {
      slug: "advertising-disclosure",
      number: "09",
      title: "Advertising Disclosure",
      icon: "📢",
      short: "How this site is funded — ads, Google AdSense and affiliate transparency",
      sections: [
        { heading: "How this site is funded", paragraphs: [
          `${name} (${url}) is free to use. To cover hosting and development costs, the site is supported by advertising — specifically ads served via ${d.adNetworks || "Google AdSense and other advertising networks"}. Ads help keep the service free for everyone.`,
        ]},
        { heading: "Google AdSense and personalised ads", paragraphs: [
          "Third-party vendors, including Google, use cookies to serve ads based on a visitor's prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve personalised ads to users based on their visits to this site and/or other sites on the Internet.",
        ], bullets: [
          "You may opt out of personalised advertising by visiting Google Ads Settings (adssettings.google.com).",
          "Alternatively, opt out of participating vendors' use of cookies for personalised advertising at aboutads.info (US) or youronlinechoices.com (EU).",
          "Visitors in the EEA/UK are shown a certified consent message (IAB TCF) before personalised ads are served, where required.",
        ]},
        { heading: "Affiliate links and sponsored content", paragraphs: [
          d.hasAffiliateLinks === "no"
            ? "This site does not use affiliate links. If that changes, this page will be updated and affiliate links will always be clearly disclosed."
            : `Some links on this site may be affiliate links (${d.affiliatePrograms || "affiliate programmes we participate in"}): if you buy through them, we may earn a small commission at no extra cost to you. Sponsored content, if any, is clearly labelled as such. Our editorial and tool decisions are not for sale, and we only recommend products we genuinely believe are useful.`,
        ]},
        { heading: "Advertiser content and third-party ads", paragraphs: [
          "Ads displayed on this site come from advertising networks and are not an endorsement of the advertised products or services. Advertisers are solely responsible for their ad content. We do not allow ads that violate our policies or applicable law, and we remove reported ads that do.",
          `Report a problematic ad or ask about advertising: ${email}.`,
        ]},
        { heading: "Your choices", paragraphs: [
          "You can control ad personalisation and cookies in your browser and ad settings. Blocking advertising cookies may result in less relevant (but still present) ads. For details on data used for advertising, see our Privacy Policy and Cookie Policy.",
        ]},
      ],
    },
    {
      slug: "dmca",
      number: "10",
      title: "DMCA Policy",
      icon: "©️",
      short: "Copyright complaints, takedown process and counter-notifications",
      sections: [
        { heading: "Our approach to copyright", paragraphs: [
          `${company} respects the intellectual-property rights of others and complies with the Digital Millennium Copyright Act (DMCA) and equivalent laws. If you believe content on ${name} infringes your copyright, follow the process below and we will act promptly.`,
        ]},
        { heading: "Filing a takedown notice", paragraphs: [
          `Send a written notice to our designated copyright agent${d.dmcaAgentName ? `, ${d.dmcaAgentName},` : ""} at ${d.dmcaAgentEmail || email} including:`,
        ], bullets: [
          "Your full name, address, phone number and email address.",
          "Identification of the copyrighted work you claim has been infringed (or a representative list).",
          "The exact URL/ location of the allegedly infringing material on the site.",
          "A statement that you have a good-faith belief the use is unauthorised by the copyright owner, its agent, or the law.",
          "A statement, under penalty of perjury, that the information in your notice is accurate and that you are the owner or authorised to act for the owner.",
          "Your physical or electronic signature.",
        ]},
        { heading: "What happens next", paragraphs: [
          "On receiving a complete notice we will promptly remove or disable access to the identified material and notify the user who posted it (where identifiable). We may also notify the claimant if details are incomplete and request the missing information.",
        ]},
        { heading: "Counter-notification", paragraphs: [
          "If your content was removed in error, you may submit a counter-notification with your contact details, identification of the removed material, a statement under penalty of perjury that you removed it by mistake or misidentification, and consent to the jurisdiction of the courts where you live. Valid counter-notices are forwarded to the claimant; material may be restored 10–14 business days later unless the claimant files a court action.",
        ]},
        { heading: "Repeat infringers", paragraphs: [
          "We will terminate accounts of users who repeatedly infringe copyright, in appropriate circumstances and at our sole discretion.",
        ]},
        { heading: "Misrepresentations", paragraphs: [
          "Knowingly making false claims of infringement (or false counter-notifications) may expose you to liability for damages, including under Section 512(f) of the DMCA.",
        ]},
      ],
    },
    {
      slug: "accessibility",
      number: "11",
      title: "Accessibility Statement",
      icon: "♿",
      short: "Our WCAG commitment and how to report accessibility issues",
      sections: [
        { heading: "Our commitment", paragraphs: [
          `${name} is committed to ensuring digital accessibility for people of all abilities. We aim to conform to the Web Content Accessibility Guidelines (${d.accessibilityStandard || "WCAG 2.1 Level AA"}) and to applicable accessibility law in ${jur}. Accessibility is an ongoing effort, not a one-time fix.`,
        ]},
        { heading: "Measures we take", paragraphs: [
          "To help achieve these goals we:",
        ], bullets: [
          "Use semantic HTML, landmarks and descriptive link text.",
          "Maintain sufficient colour contrast and visible focus indicators.",
          "Support full keyboard navigation and respect reduced-motion preferences.",
          "Provide text alternatives for meaningful images and ensure forms have labels and error guidance.",
        ]},
        { heading: "Known limitations", paragraphs: [
          `Despite our efforts, ${d.knownLimitations || "some content may not yet be fully accessible."} We document known issues here as we find them and prioritise fixes by impact.`,
        ]},
        { heading: "Feedback and contact", paragraphs: [
          `We welcome feedback on the accessibility of ${name}. If you encounter accessibility barriers, tell us the page, the problem and your setup (browser, assistive technology) at ${email} and we will work to provide the content in an accessible format. We aim to respond within a few business days.`,
        ]},
        { heading: "Enforcement", paragraphs: [
          "If you are not satisfied with our response, you may contact your local accessibility or equality body in your country/region.",
        ]},
      ],
    },
    {
      slug: "do-not-sell",
      number: "12",
      title: "Do Not Sell or Share My Personal Information",
      icon: "🚫",
      short: "CCPA/CPRA rights — opt out of sale or sharing for cross-context advertising",
      sections: [
        { heading: "Your rights under California law", paragraphs: [
          `Under the California Consumer Privacy Act as amended by the CPRA, California residents have the right to opt out of the "sale" or "sharing" of their personal information for cross-context behavioural advertising, and to know, delete and correct personal information we hold. ${name} does not sell personal information for money.`,
        ]},
        { heading: "Sharing for advertising", paragraphs: [
          "When we display personalised ads (for example via Google AdSense), ad partners may be considered to receive personal information (such as cookie identifiers) in exchange for ad services, which California law may treat as a 'share' for cross-context advertising. To opt out:",
        ], bullets: [
          `Email ${d.privacyRightsEmail || email} with the subject 'Do Not Sell or Share' from the email address associated with your request, and we will honour it within 15 business days.`,
          "Use the Global Privacy Control (GPC) signal in your browser — we honour recognised opt-out preference signals where technically supported.",
          "You can also opt out of personalised ads at adssettings.google.com or aboutads.info.",
        ]},
        { heading: "Non-residents", paragraphs: [
          "Many of these choices are available to all visitors regardless of where you live. If your state or country provides similar rights (for example Colorado, Connecticut, Virginia, Texas or the EEA/UK), contact us and we will honour your request to the extent required by your local law.",
        ]},
        { heading: "Verification and timing", paragraphs: [
          "We may need to verify your identity before acting on a deletion or access request, but never for an opt-out of sale/sharing claim. We will confirm receipt promptly and generally complete verified requests within 45 days (extendable once with notice), as permitted by law.",
        ]},
        { heading: "No discrimination", paragraphs: [
          "Exercising your rights will not result in denial of service, different pricing, or a lower quality of service, except where permitted by law.",
        ]},
        { heading: "Contact", paragraphs: [
          `Questions about your privacy rights? Email ${company} at ${d.privacyRightsEmail || email}. Last updated: ${date}.`,
        ]},
      ],
    },
  ];
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function legalDocToHtml(doc: LegalDoc, info: LegalSiteInfo): string {
  const date = new Date(info.effectiveDate || Date.now()).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
  const body = doc.sections
    .map((sec) => {
      const paras = sec.paragraphs.map((p) => `    <p>${esc(p)}</p>`).join("\n");
      const bullets = sec.bullets
        ? `\n    <ul>\n${sec.bullets.map((b) => `      <li>${esc(b)}</li>`).join("\n")}\n    </ul>`
        : "";
      return `  <h2>${esc(sec.heading)}</h2>\n${paras}${bullets}`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(doc.title)} — ${esc(info.siteName)}</title>
  <style>
    body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; line-height: 1.7; color: #1a1a1a; }
    h1 { font-size: 28px; margin-bottom: 4px; }
    h2 { font-size: 19px; margin-top: 28px; color: #2563EB; }
    .meta { color: #666; font-size: 14px; margin-bottom: 24px; }
    a { color: #2563EB; }
    li { margin: 4px 0; }
  </style>
</head>
<body>
  <h1>${esc(doc.title)}</h1>
  <p class="meta">Effective date: ${esc(date)} · ${esc(info.siteName)} · ${esc(info.websiteUrl)}</p>
${body}
  <hr />
  <p class="meta">Generated with the Legal Page Generator. This template is provided for convenience and is not legal advice — please review it and adapt it to your jurisdiction before publishing.</p>
</body>
</html>
`;
}

export function legalDocToText(doc: LegalDoc, info: LegalSiteInfo): string {
  const date = new Date(info.effectiveDate || Date.now()).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
  const lines: string[] = [
    `${doc.title} — ${info.siteName}`,
    `Effective date: ${date} · ${info.websiteUrl}`,
    "",
  ];
  for (const sec of doc.sections) {
    lines.push(sec.heading.toUpperCase(), "");
    for (const p of sec.paragraphs) lines.push(p, "");
    if (sec.bullets) {
      for (const b of sec.bullets) lines.push(`- ${b}`);
      lines.push("");
    }
  }
  lines.push("—", "This template is provided for convenience and is not legal advice. Please review it and adapt it to your jurisdiction before publishing.");
  return lines.join("\n");
}

export function downloadTextFile(content: string, filename: string, mime = "text/plain") {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
