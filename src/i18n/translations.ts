import { defaultLocale, type AppLocale } from "@/i18n/config";

export type TranslationDictionary = {
  languageSwitcher: {
    label: string;
    hint: string;
  };
  brand: {
    name: string;
    adminName: string;
    tagline: string;
  };
  nav: {
    home: string;
    service: string;
    howItWorks: string;
    trust: string;
    support: string;
    signIn: string;
    newRequest: string;
    dashboard: string;
    profile: string;
    requestQueue: string;
    userRoles: string;
    pricingRules: string;
    contentStudio: string;
    exitAdmin: string;
    adminQueue: string;
    backToHome: string;
    account: string;
    legal: string;
    createAccount: string;
    terms: string;
    privacy: string;
    shippingGuide: string;
  };
  home: {
    heroTitle: string;
    heroDescription: string;
    primaryCta: string;
    secondaryCta: string;
    processTitle: string;
    processDescription: string;
    processSteps: Array<{
      title: string;
      text: string;
    }>;
    trustTitle: string;
    trustDescription: string;
    trustCards: Array<{
      title: string;
      text: string;
    }>;
  };
  auth: {
    signInTitle: string;
    signUpTitle: string;
    signInDescription: string;
    signUpDescription: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    passwordsDoNotMatch: string;
    authFailed: string;
    serverRetry: string;
    signingIn: string;
    creatingAccount: string;
    signIn: string;
    createAccount: string;
    noAccountYet: string;
    alreadyHaveAccount: string;
    createOne: string;
  };
  support: {
    title: string;
    description: string;
    chatTitle: string;
    chatDescription: string;
    telegram: string;
    whatsapp: string;
    callTitle: string;
    callDescription: string;
    officeLabel: string;
    linksTitle: string;
    linksDescription: string;
    officialStoresTitle: string;
    unofficialStoresTitle: string;
    officialStores: string[];
    unofficialStores: string[];
    paymentTitle: string;
    paymentFaqs: Array<{
      title: string;
      text: string;
    }>;
  };
  dashboard: {
    welcomeBack: string;
    overview: string;
    activeOrders: string;
    currentlyInProgress: string;
    pendingEstimates: string;
    awaitingConfirmation: string;
    profileDetails: string;
    preferredLanguage: string;
    manageProfile: string;
    activeRequestsOrders: string;
    noRequests: string;
    submitted: string;
    viewStatus: string;
    orders: string;
    noOrders: string;
    created: string;
    viewOrder: string;
    noContact: string;
  };
  profile: {
    title: string;
    description: string;
    security: string;
    personalDetails: string;
    contactPreferences: string;
    firstName: string;
    lastName: string;
    emailAddress: string;
    phoneNumber: string;
    preferredLanguage: string;
    telegramUsername: string;
    preferredContactMethod: string;
    whatsappNumber: string;
    deliveryAddress: string;
    recipientName: string;
    deliveryPhone: string;
    country: string;
    streetAddress: string;
    addressLine2: string;
    city: string;
    region: string;
    postalCode: string;
    saveChanges: string;
    saving: string;
    profileSaveError: string;
    profileSaveSuccess: string;
    passwordCurrent: string;
    passwordNew: string;
    passwordConfirmNew: string;
    updatePassword: string;
    updatingPassword: string;
    passwordSaveError: string;
    passwordSaveSuccess: string;
  };
  adminQueue: {
    title: string;
    description: string;
    searchPlaceholder: string;
    allStatuses: string;
    apply: string;
    reset: string;
    needsReview: string;
    pendingEstimate: string;
    chatNeeded: string;
    matchingRequests: string;
    showingFiltered: string;
    showingAll: string;
    batchSummary: string;
    items: string;
    status: string;
    submitted: string;
    action: string;
    review: string;
    noMatches: string;
    itemsLabel: string;
    requireReview: string;
    knownStorePending: string;
    paymentPrefix: string;
  };
  adminUsers: {
    title: string;
    description: string;
    searchPlaceholder: string;
    search: string;
    reset: string;
    totalUsers: string;
    admins: string;
    customers: string;
    matches: string;
    showingMatched: string;
    showingAll: string;
    user: string;
    contact: string;
    role: string;
    created: string;
    action: string;
    unnamedUser: string;
    noEmail: string;
    noPhone: string;
    language: string;
    makeAdmin: string;
    makeCustomer: string;
    noUsers: string;
  };
  adminPricing: {
    title: string;
    description: string;
    backToQueue: string;
    activeCategories: string;
    avgCargo: string;
    avgServiceFee: string;
    trackedDomains: string;
    activeCategoriesHelp: string;
    avgCargoHelp: string;
    avgServiceFeeHelp: string;
    trackedDomainsHelp: string;
    categoryDefaults: string;
    weight: string;
    cargoPerKg: string;
    servicePercent: string;
    riskPercent: string;
    minDays: string;
    maxDays: string;
    save: string;
    domainRulesTitle: string;
    domainRulesDescription: string;
    reviewOnlyActive: string;
    hostname: string;
    trustLevel: string;
    teamNote: string;
    active: string;
    trusted: string;
    marketplace: string;
    reviewOnly: string;
    sourceHint: string;
    newHostname: string;
    optionalNote: string;
    addRule: string;
    quoteRules: string;
    operationalNotes: string;
    quoteRuleItems: string[];
    operationalNotesBody: string;
  };
  adminContent: {
    title: string;
    description: string;
    sharedSettings: string;
    sharedHelp: string;
    localizedSection: string;
    saveSection: string;
    localeLabel: string;
    brandName: string;
    adminBrandName: string;
    brandTagline: string;
    footerDescription: string;
    footerServiceTitle: string;
    footerAccountTitle: string;
    footerLegalTitle: string;
    logoImageUrl: string;
    supportPhone: string;
    telegramUrl: string;
    whatsappUrl: string;
    footerTermsUrl: string;
    footerPrivacyUrl: string;
    footerShippingGuideUrl: string;
    heroTitle: string;
    heroDescription: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    heroImageUrl: string;
    processTitle: string;
    processDescription: string;
    processStep1Title: string;
    processStep1Text: string;
    processStep2Title: string;
    processStep2Text: string;
    processStep3Title: string;
    processStep3Text: string;
    processStep4Title: string;
    processStep4Text: string;
    trustTitle: string;
    trustDescription: string;
    trustCard1Title: string;
    trustCard1Text: string;
    trustCard2Title: string;
    trustCard2Text: string;
    trustCard3Title: string;
    trustCard3Text: string;
    supportTitle: string;
    supportDescription: string;
    chatTitle: string;
    chatDescription: string;
    callTitle: string;
    callDescription: string;
    officeLabel: string;
    linksTitle: string;
    linksDescription: string;
    officialStoresTitle: string;
    officialStore1: string;
    officialStore2: string;
    officialStore3: string;
    officialStore4: string;
    unofficialStoresTitle: string;
    unofficialStore1: string;
    unofficialStore2: string;
    unofficialStore3: string;
    paymentTitle: string;
    paymentFaq1Title: string;
    paymentFaq1Text: string;
    paymentFaq2Title: string;
    paymentFaq2Text: string;
    paymentFaq3Title: string;
    paymentFaq3Text: string;
    supportImageUrl: string;
    homeSection: string;
    supportSection: string;
    requestSection: string;
    requestTitle: string;
    requestDescription: string;
    requestTrustTitle: string;
    requestTrustDescription: string;
  };
  adminDetail: {
    submittedWithItems: string;
    backToQueue: string;
    reviewBanner: string;
    customerInput: string;
    itemNumber: string;
    adminEstimation: string;
    quantity: string;
    size: string;
    color: string;
    status: string;
    note: string;
    notAvailable: string;
    detectedSourcePrice: string;
    estimatedWeight: string;
    currentTotal: string;
    adminInternalNote: string;
    adminInternalPlaceholder: string;
    saveEstimate: string;
    moveTo: string;
    customerProfile: string;
    conciergeCustomer: string;
    noEmailAvailable: string;
    noContactDetails: string;
    preferredContact: string;
    pending: string;
    defaultDeliveryAddress: string;
    estimateSummary: string;
    batchTotal: string;
    needsReview: string;
    deliveryWindow: string;
    finishAnalysisFirst: string;
    finalizeNotify: string;
    orderOperations: string;
    openCustomerOrder: string;
    reference: string;
    total: string;
    latestPayment: string;
    notStarted: string;
    paidAt: string;
    orderCreationHint: string;
    timelineMessages: string;
    noMessagesYet: string;
    messagePlaceholder: string;
    sendUpdate: string;
    notificationQueue: string;
    sendAllPending: string;
    noNotifications: string;
    queued: string;
    sent: string;
    failed: string;
    retrySend: string;
    sendNow: string;
    failureReason: string;
    markFailed: string;
    phoneCall: string;
  };
  requestPage: {
    title: string;
    description: string;
    trustTitle: string;
    trustDescription: string;
  };
  requestForm: {
    item: string;
    remove: string;
    productLink: string;
    productName: string;
    store: string;
    category: string;
    quantity: string;
    size: string;
    color: string;
    itemNote: string;
    addAnother: string;
    generalNote: string;
    generalNotePlaceholder: string;
    itemNotePlaceholder: string;
    storePlaceholder: string;
    colorPlaceholder: string;
    sizePlaceholder: string;
    submitting: string;
    submit: string;
    fallbackError: string;
    batchId: string;
    items: string;
    grandTotal: string;
    estimatedNow: string;
    stillChecking: string;
    needsReview: string;
    sentToChat: string;
    pending: string;
    openStatus: string;
    openDashboard: string;
  };
  requestFeedback: {
    pendingMessage: string;
    completedMessage: string;
    partialMessage: string;
    pendingGrandTotal: string;
  };
  requestError: {
    eyebrow: string;
    title: string;
    description: string;
    whatHappened: string;
    errorDigest: string;
    tryAgain: string;
    recoveryNotes: string;
    notes: string[];
  };
  customerRequestDetail: {
    orderInFulfilment: string;
    orderInFulfilmentDescription: string;
    fulfilmentActive: string;
    estimateReady: string;
    estimateReadyDescription: string;
    awaitingPayment: string;
    awaitingPaymentDescription: string;
    paymentRequired: string;
    underReview: string;
    underReviewDescription: string;
    requestReceived: string;
    requestReceivedDescription: string;
    pendingEstimate: string;
    estimateTimingNote: string;
    conciergeProgressNote: string;
    store: string;
    qty: string;
    summary: string;
    needsReview: string;
    currentStatus: string;
    payNow: string;
    paymentStatus: string;
    order: string;
    orderStatus: string;
    latestPayment: string;
    paidAt: string;
    messagesUpdates: string;
    noMessagesYet: string;
    messagePlaceholder: string;
    sendMessage: string;
    needHelp: string;
    needHelpDescription: string;
  };
  orderDetail: {
    title: string;
    orderLinked: string;
    batchDossier: string;
    paymentRequired: string;
    paymentRequiredDescription: string;
    payNow: string;
    created: string;
    reference: string;
    latestPayment: string;
    provider: string;
    amount: string;
    paidAt: string;
    purchasedItems: string;
    orderTimeline: string;
    timelineEmpty: string;
    qty: string;
  };
  checkout: {
    title: string;
    description: string;
    provider: string;
    amount: string;
    status: string;
    sessionTitle: string;
    created: string;
    expires: string;
    sandboxNote: string;
    paidMessage: string;
    currentSession: string;
    closedMessage: string;
    payNow: string;
    simulateFailed: string;
    simulateExpired: string;
    simulateCanceled: string;
  };
  statuses: {
    pendingConfirmation: string;
    notDetected: string;
  };
  actions: {
    signOut: string;
    signingOut: string;
  };
};

const en: TranslationDictionary = {
  languageSwitcher: {
    label: "Language",
    hint: "Choose site language",
  },
  brand: {
    name: "Atelier Eight",
    adminName: "Atelier Admin",
    tagline: "Premium cross-border shopping concierge for Uzbekistan.",
  },
  nav: {
    home: "Home",
    service: "Our Service",
    howItWorks: "How It Works",
    trust: "Why Trust Us",
    support: "Support",
    signIn: "Sign In",
    newRequest: "New Request",
    dashboard: "Dashboard",
    profile: "Profile",
    requestQueue: "Request Queue",
    userRoles: "User Roles",
    pricingRules: "Pricing & Rules",
    contentStudio: "Content Studio",
    exitAdmin: "Exit Admin",
    adminQueue: "Open admin queue",
    backToHome: "Back to home",
    account: "Account",
    legal: "Legal",
    createAccount: "Create Account",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    shippingGuide: "Shipping Guide",
  },
  home: {
    heroTitle: "Premium shopping from the US & EU, delivered to your door.",
    heroDescription:
      "Atelier Eight is your personal shopping concierge. Paste any product link from official US and EU stores, and we handle the purchasing, cargo, and delivery to Uzbekistan.",
    primaryCta: "Start a Request",
    secondaryCta: "How it works",
    processTitle: "The Atelier Process",
    processDescription: "Four simple steps to get exactly what you want.",
    processSteps: [
      { title: "Paste Link", text: "Share a product page from a trusted retailer." },
      { title: "We Confirm", text: "Our team checks the item and prepares the landed total." },
      { title: "We Purchase", text: "After approval, we buy and handle the logistics." },
      { title: "Delivery", text: "Track your package until it safely arrives in Uzbekistan." },
    ],
    trustTitle: "Why trust Atelier Eight?",
    trustDescription:
      "We are a service-first company. You are not buying from an anonymous marketplace; you are hiring a dedicated team to manage your purchase.",
    trustCards: [
      { title: "Transparent Pricing", text: "We calculate the expected total before you pay." },
      { title: "Guaranteed Authentic", text: "We prioritize official links and verified retailers." },
      { title: "Human Support", text: "Our concierge team stays available through the full process." },
    ],
  },
  auth: {
    signInTitle: "Welcome back",
    signUpTitle: "Create your account",
    signInDescription: "Sign in to manage requests, track updates, and review concierge messages.",
    signUpDescription: "Open your Atelier Eight account to request products and manage deliveries.",
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    phone: "Phone number",
    password: "Password",
    confirmPassword: "Confirm password",
    passwordsDoNotMatch: "Passwords do not match.",
    authFailed: "We could not complete authentication just now.",
    serverRetry: "We could not connect to the server. Please retry.",
    signingIn: "Signing in...",
    creatingAccount: "Creating account...",
    signIn: "Sign In",
    createAccount: "Create Account",
    noAccountYet: "No account yet?",
    alreadyHaveAccount: "Already have an account?",
    createOne: "Create one",
  },
  support: {
    title: "How can we help?",
    description: "Our concierge team is here to assist you with every step of your international shopping experience.",
    chatTitle: "Chat with Concierge",
    chatDescription: "Get support through Telegram or WhatsApp from our concierge team during working hours.",
    telegram: "Telegram",
    whatsapp: "WhatsApp",
    callTitle: "Call Support",
    callDescription: "Speak directly with a support agent for urgent payment or delivery questions.",
    officeLabel: "Tashkent Office",
    linksTitle: "How to send a product link",
    linksDescription: "For faster and more accurate estimates, please provide direct links from official brand stores or verified large retailers.",
    officialStoresTitle: "Official Stores",
    unofficialStoresTitle: "Unofficial / Marketplaces",
    officialStores: ["zara.com/us", "ralphlauren.com", "sephora.com", "net-a-porter.com"],
    unofficialStores: ["ebay.com", "Random Instagram shops", "Unverified resellers"],
    paymentTitle: "Payments & Process",
    paymentFaqs: [
      {
        title: "When do I pay?",
        text: "You only pay after our team has reviewed the links, verified availability, and calculated the final landed cost in UZS.",
      },
      {
        title: "What does the final cost include?",
        text: "Product price, store shipping or tax, international cargo, and the Atelier Eight service fee.",
      },
      {
        title: "How long does delivery take?",
        text: "US shipments usually arrive in 10-14 business days after reaching our overseas warehouse, and EU orders usually arrive in 7-10 days.",
      },
    ],
  },
  dashboard: {
    welcomeBack: "Welcome back",
    overview: "Here is an overview of your recent requests and concierge orders.",
    activeOrders: "Active Orders",
    currentlyInProgress: "Currently in progress",
    pendingEstimates: "Pending Estimates",
    awaitingConfirmation: "Awaiting confirmation",
    profileDetails: "Profile Details",
    preferredLanguage: "Preferred language",
    manageProfile: "Manage Profile",
    activeRequestsOrders: "Active Requests & Orders",
    noRequests: "No requests yet. Start your first concierge order to see it here.",
    submitted: "Submitted",
    viewStatus: "View Status",
    orders: "Orders",
    noOrders: "Confirmed orders will appear here once your requests move forward.",
    created: "Created",
    viewOrder: "View Order",
    noContact: "No contact details yet",
  },
  profile: {
    title: "Profile Settings",
    description: "Manage your personal information and contact preferences.",
    security: "Security",
    personalDetails: "Personal Details",
    contactPreferences: "Contact & Preferences",
    firstName: "First Name",
    lastName: "Last Name",
    emailAddress: "Email Address",
    phoneNumber: "Phone Number",
    preferredLanguage: "Preferred Language",
    telegramUsername: "Telegram Username",
    preferredContactMethod: "Preferred Contact Method",
    whatsappNumber: "WhatsApp Number",
    deliveryAddress: "Delivery Address",
    recipientName: "Recipient Name",
    deliveryPhone: "Delivery Phone",
    country: "Country",
    streetAddress: "Street Address",
    addressLine2: "Address Line 2",
    city: "City",
    region: "Region",
    postalCode: "Postal Code",
    saveChanges: "Save Changes",
    saving: "Saving...",
    profileSaveError: "We could not save your profile just now.",
    profileSaveSuccess: "Profile updated successfully.",
    passwordCurrent: "Current Password",
    passwordNew: "New Password",
    passwordConfirmNew: "Confirm New Password",
    updatePassword: "Update Password",
    updatingPassword: "Updating...",
    passwordSaveError: "We could not update your password just now.",
    passwordSaveSuccess: "Password updated successfully.",
  },
  adminQueue: {
    title: "Request Queue",
    description: "Manage incoming customer requests and estimates.",
    searchPlaceholder: "Search by batch, item, or store...",
    allStatuses: "All statuses",
    apply: "Apply",
    reset: "Reset",
    needsReview: "Needs Review",
    pendingEstimate: "Pending Estimate",
    chatNeeded: "Chat Needed",
    matchingRequests: "Matching Requests",
    showingFiltered: "Showing {filtered} of {total} requests",
    showingAll: "Showing all {total} requests",
    batchSummary: "Batch ID / Summary",
    items: "Items",
    status: "Status",
    submitted: "Submitted",
    action: "Action",
    review: "Review",
    noMatches: "No matching requests found. Try a different search or reset the filters.",
    itemsLabel: "items",
    requireReview: "require review",
    knownStorePending: "Known store pending",
    paymentPrefix: "Payment",
  },
  adminUsers: {
    title: "User Roles",
    description: "Promote customers to admin access or return admins to customer access.",
    searchPlaceholder: "Search by email, name, or phone...",
    search: "Search",
    reset: "Reset",
    totalUsers: "Total Users",
    admins: "Admins",
    customers: "Customers",
    matches: "Matches",
    showingMatched: "Showing {count} matched users",
    showingAll: "Showing all {count} users",
    user: "User",
    contact: "Contact",
    role: "Role",
    created: "Created",
    action: "Action",
    unnamedUser: "Unnamed user",
    noEmail: "No email",
    noPhone: "No phone",
    language: "Language",
    makeAdmin: "Make Admin",
    makeCustomer: "Make Customer",
    noUsers: "No users found for this search.",
  },
  adminPricing: {
    title: "Pricing & Rules",
    description: "Control category defaults, cargo rates, and service margins for the concierge team.",
    backToQueue: "Back to queue",
    activeCategories: "Active Categories",
    avgCargo: "Avg. Cargo / kg",
    avgServiceFee: "Avg. Service Fee",
    trackedDomains: "Tracked Domains",
    activeCategoriesHelp: "Category defaults currently stored in the pricing engine.",
    avgCargoHelp: "Average cargo charge across your current category rules.",
    avgServiceFeeHelp: "Default service margin used in automated estimates.",
    trackedDomainsHelp: "Hostnames with a stored trust rule for the estimate engine.",
    categoryDefaults: "Category Defaults",
    weight: "Weight (g)",
    cargoPerKg: "Cargo / kg",
    servicePercent: "Service %",
    riskPercent: "Risk %",
    minDays: "Min Days",
    maxDays: "Max Days",
    save: "Save",
    domainRulesTitle: "Store Domain Trust Rules",
    domainRulesDescription: "Control which hostnames are treated as trusted stores, marketplaces, or review-only sources.",
    reviewOnlyActive: "{count} review-only domains currently active",
    hostname: "Hostname",
    trustLevel: "Trust Level",
    teamNote: "Team Note",
    active: "Active",
    trusted: "Trusted",
    marketplace: "Marketplace",
    reviewOnly: "Review Only",
    sourceHint: "How should ops treat this source?",
    newHostname: "New Hostname",
    optionalNote: "Optional note for operations",
    addRule: "Add Rule",
    quoteRules: "Quote Rules",
    operationalNotes: "Operational Notes",
    quoteRuleItems: [
      "Official store links should receive the fastest pricing path.",
      "Unknown or review-only domains must route to review or chat, never auto-confirm.",
      "Grand totals remain hidden while any item still lacks a clean estimate.",
    ],
    operationalNotesBody:
      "Changes you make here affect future automated estimates. Existing requests keep their saved estimate snapshots, which helps the team audit pricing and trust-rule changes over time.",
  },
  adminContent: {
    title: "Content Studio",
    description: "Manage editable homepage, support, footer, brand, and contact content without code changes.",
    sharedSettings: "Shared Site Settings",
    sharedHelp: "These settings affect shared branding, footer links, and support contact details across public pages.",
    localizedSection: "Localized Content",
    saveSection: "Save Section",
    localeLabel: "Locale",
    brandName: "Brand Name",
    adminBrandName: "Admin Brand Name",
    brandTagline: "Brand Tagline",
    footerDescription: "Footer Description",
    footerServiceTitle: "Footer Service Column Title",
    footerAccountTitle: "Footer Account Column Title",
    footerLegalTitle: "Footer Legal Column Title",
    logoImageUrl: "Logo Image URL",
    supportPhone: "Support Phone",
    telegramUrl: "Telegram URL",
    whatsappUrl: "WhatsApp URL",
    footerTermsUrl: "Footer Terms URL",
    footerPrivacyUrl: "Footer Privacy URL",
    footerShippingGuideUrl: "Footer Shipping Guide URL",
    heroTitle: "Hero Title",
    heroDescription: "Hero Description",
    primaryCtaLabel: "Primary CTA Label",
    secondaryCtaLabel: "Secondary CTA Label",
    heroImageUrl: "Hero Image URL",
    processTitle: "Process Title",
    processDescription: "Process Description",
    processStep1Title: "Process Step 1 Title",
    processStep1Text: "Process Step 1 Description",
    processStep2Title: "Process Step 2 Title",
    processStep2Text: "Process Step 2 Description",
    processStep3Title: "Process Step 3 Title",
    processStep3Text: "Process Step 3 Description",
    processStep4Title: "Process Step 4 Title",
    processStep4Text: "Process Step 4 Description",
    trustTitle: "Trust Title",
    trustDescription: "Trust Description",
    trustCard1Title: "Trust Card 1 Title",
    trustCard1Text: "Trust Card 1 Description",
    trustCard2Title: "Trust Card 2 Title",
    trustCard2Text: "Trust Card 2 Description",
    trustCard3Title: "Trust Card 3 Title",
    trustCard3Text: "Trust Card 3 Description",
    supportTitle: "Support Title",
    supportDescription: "Support Description",
    chatTitle: "Chat Card Title",
    chatDescription: "Chat Card Description",
    callTitle: "Call Card Title",
    callDescription: "Call Card Description",
    officeLabel: "Office Label",
    linksTitle: "Link Guide Title",
    linksDescription: "Link Guide Description",
    officialStoresTitle: "Official Stores Title",
    officialStore1: "Official Store 1",
    officialStore2: "Official Store 2",
    officialStore3: "Official Store 3",
    officialStore4: "Official Store 4",
    unofficialStoresTitle: "Unofficial Stores Title",
    unofficialStore1: "Unofficial Store 1",
    unofficialStore2: "Unofficial Store 2",
    unofficialStore3: "Unofficial Store 3",
    paymentTitle: "Payment FAQ Title",
    paymentFaq1Title: "Payment FAQ 1 Title",
    paymentFaq1Text: "Payment FAQ 1 Description",
    paymentFaq2Title: "Payment FAQ 2 Title",
    paymentFaq2Text: "Payment FAQ 2 Description",
    paymentFaq3Title: "Payment FAQ 3 Title",
    paymentFaq3Text: "Payment FAQ 3 Description",
    supportImageUrl: "Support Image URL",
    homeSection: "Homepage Content",
    supportSection: "Support Page Content",
    requestSection: "Request Page Content",
    requestTitle: "Request Page Title",
    requestDescription: "Request Page Description",
    requestTrustTitle: "Request Trust Block Title",
    requestTrustDescription: "Request Trust Block Description",
  },
  adminDetail: {
    submittedWithItems: "Submitted {date} • {count} items",
    backToQueue: "Back to Queue",
    reviewBanner: "Review is required for unclear links, missing live price extraction, or risky product pages.",
    customerInput: "Customer Input",
    itemNumber: "Item {count}",
    adminEstimation: "Admin Estimation",
    quantity: "Quantity",
    size: "Size",
    color: "Color",
    status: "Status",
    note: "Note",
    notAvailable: "N/A",
    detectedSourcePrice: "Detected / Source Price",
    estimatedWeight: "Est. Weight (g)",
    currentTotal: "Current Total",
    adminInternalNote: "Admin Internal Note",
    adminInternalPlaceholder: "Any sourcing issue, pricing caveat, or note for the team?",
    saveEstimate: "Save Estimate",
    moveTo: "Move to {status}",
    customerProfile: "Customer Profile",
    conciergeCustomer: "Concierge Customer",
    noEmailAvailable: "No email available",
    noContactDetails: "No contact details",
    preferredContact: "Preferred contact",
    pending: "Pending",
    defaultDeliveryAddress: "Default Delivery Address",
    estimateSummary: "Estimate Summary",
    batchTotal: "Batch Total",
    needsReview: "Needs Review",
    deliveryWindow: "Delivery Window",
    finishAnalysisFirst: "Finish Analysis First",
    finalizeNotify: "Finalize & Notify Customer",
    orderOperations: "Order Operations",
    openCustomerOrder: "Open customer order",
    reference: "Reference",
    total: "Total",
    latestPayment: "Latest Payment",
    notStarted: "Not started",
    paidAt: "Paid At",
    orderCreationHint: "The order record will be created automatically when you finalize the request for the customer.",
    timelineMessages: "Timeline / Messages",
    noMessagesYet: "No messages yet.",
    messagePlaceholder: "Write an update, sourcing note, or customer-facing reply...",
    sendUpdate: "Send Update",
    notificationQueue: "Notification Queue",
    sendAllPending: "Send All Pending Notifications",
    noNotifications: "No notification events have been queued yet.",
    queued: "Queued",
    sent: "Sent",
    failed: "Failed",
    retrySend: "Retry Send",
    sendNow: "Send Now",
    failureReason: "Failure reason",
    markFailed: "Mark Failed",
    phoneCall: "Phone Call",
  },
  requestPage: {
    title: "New Request",
    description: "Paste your product links below. Our team will review and calculate the landed cost.",
    trustTitle: "Trust Guidance",
    trustDescription:
      "Please use official brand stores or verified retailers whenever possible. Unclear links will be routed to manual verification by our team.",
  },
  requestForm: {
    item: "Item",
    remove: "Remove",
    productLink: "Product Link *",
    productName: "Product name",
    store: "Store",
    category: "Category",
    quantity: "Quantity",
    size: "Size",
    color: "Color / Shade",
    itemNote: "Item Note",
    addAnother: "Add Another Product",
    generalNote: "General Request Note",
    generalNotePlaceholder: "Do you have any preferences for delivery or questions for our team?",
    itemNotePlaceholder: "Any specific instructions for this item?",
    storePlaceholder: "Nike, Sephora, Zara...",
    colorPlaceholder: "Navy, Hope...",
    sizePlaceholder: "M, 38",
    submitting: "Submitting...",
    submit: "Submit for Analysis",
    fallbackError: "We could not submit your request. Please try again.",
    batchId: "Batch ID",
    items: "Items",
    grandTotal: "Grand Total",
    estimatedNow: "Estimated Now",
    stillChecking: "Still Checking",
    needsReview: "Needs Review",
    sentToChat: "Sent to Chat",
    pending: "Pending",
    openStatus: "Open request status",
    openDashboard: "Open dashboard",
  },
  requestFeedback: {
    pendingMessage: "We saved your request and are still checking some item details.",
    completedMessage: "Your sourcing batch is ready for review.",
    partialMessage: "Some items need manual confirmation before we can show a final grand total.",
    pendingGrandTotal: "Pending confirmation",
  },
  requestError: {
    eyebrow: "Request flow recovery",
    title: "We hit a hiccup before the sourcing form could finish loading.",
    description:
      "The good news is the rest of the app is still available. You can retry this screen immediately or jump back to a safer page while we keep improving the fault handling.",
    whatHappened: "What happened",
    errorDigest: "Error digest",
    tryAgain: "Try again",
    recoveryNotes: "Recovery notes",
    notes: [
      "Retry first. Most local dev issues are temporary while the app recompiles.",
      "If the problem repeats, refresh the page once and keep the browser on this route.",
      "You can also open the admin queue while we debug the request experience.",
    ],
  },
  customerRequestDetail: {
    orderInFulfilment: "Order In Fulfilment",
    orderInFulfilmentDescription: "Your payment has been received and the order is moving through purchase or shipping updates.",
    fulfilmentActive: "Fulfilment Active",
    estimateReady: "Estimate Ready",
    estimateReadyDescription: "We finished the estimate and your request is ready for confirmation.",
    awaitingPayment: "Awaiting Payment",
    awaitingPaymentDescription: "Your request is confirmed. Complete payment to start purchase and logistics automatically.",
    paymentRequired: "Payment Required",
    underReview: "Under Review",
    underReviewDescription: "Our team is verifying the items and checking store details before the final estimate.",
    requestReceived: "Request Received",
    requestReceivedDescription: "We are analyzing your links to calculate the landed cost.",
    pendingEstimate: "Pending Estimate",
    estimateTimingNote: "This usually takes 15-30 minutes during business hours. We will notify you when the estimate is ready.",
    conciergeProgressNote: "Our concierge team will keep you updated through the next steps of the order.",
    store: "Store",
    qty: "Qty",
    summary: "Summary",
    needsReview: "Needs Review",
    currentStatus: "Current Status",
    payNow: "Pay Now",
    paymentStatus: "Payment Status",
    order: "Order",
    orderStatus: "Order Status",
    latestPayment: "Latest Payment",
    paidAt: "Paid At",
    messagesUpdates: "Messages & Updates",
    noMessagesYet: "No messages yet. You can send a clarification or question to the concierge team below.",
    messagePlaceholder: "Ask a question, share an official store link, or clarify item details...",
    sendMessage: "Send Message",
    needHelp: "Need help?",
    needHelpDescription: "Our concierge team is available to answer any questions about your request.",
  },
  orderDetail: {
    title: "Order Detail",
    orderLinked: "Order {reference} linked to batch #{batchId}.",
    batchDossier: "Final order dossier for batch #{batchId}.",
    paymentRequired: "Payment Required",
    paymentRequiredDescription: "Your order is ready for payment. Once you complete checkout, the status will update automatically.",
    payNow: "Pay Now",
    created: "Created",
    reference: "Reference",
    latestPayment: "Latest Payment",
    provider: "Provider",
    amount: "Amount",
    paidAt: "Paid At",
    purchasedItems: "Purchased Items",
    orderTimeline: "Order Timeline",
    timelineEmpty: "Order events will appear here once the concierge team starts operational updates.",
    qty: "Qty",
  },
  checkout: {
    title: "Checkout",
    description: "Complete payment for order {reference}. Once the provider confirms the payment, your order status will update automatically.",
    provider: "Provider",
    amount: "Amount",
    status: "Status",
    sessionTitle: "Payment Session",
    created: "Created",
    expires: "Expires",
    sandboxNote: "This environment uses a sandbox payment provider. The order/payment flow is fully automatic after provider confirmation, and this page stands in for the real hosted checkout.",
    paidMessage: "Payment confirmed automatically on {date}.",
    currentSession: "this checkout session",
    closedMessage: "This sandbox checkout is now marked as {status}.",
    payNow: "Pay {amount}",
    simulateFailed: "Simulate Failed",
    simulateExpired: "Simulate Expired",
    simulateCanceled: "Simulate Canceled",
  },
  statuses: {
    pendingConfirmation: "Pending confirmation",
    notDetected: "Not detected",
  },
  actions: {
    signOut: "Sign Out",
    signingOut: "Signing Out...",
  },
};

const ru: TranslationDictionary = {
  languageSwitcher: {
    label: "\u042f\u0437\u044b\u043a",
    hint: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u044f\u0437\u044b\u043a \u0441\u0430\u0439\u0442\u0430",
  },
  brand: {
    name: "Atelier Eight",
    adminName: "Atelier Admin",
    tagline: "\u041f\u0440\u0435\u043c\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u0441\u0435\u0440\u0432\u0438\u0441 \u043c\u0435\u0436\u0434\u0443\u043d\u0430\u0440\u043e\u0434\u043d\u044b\u0445 \u043f\u043e\u043a\u0443\u043f\u043e\u043a \u0434\u043b\u044f \u0423\u0437\u0431\u0435\u043a\u0438\u0441\u0442\u0430\u043d\u0430.",
  },
  nav: {
    home: "\u0413\u043b\u0430\u0432\u043d\u0430\u044f",
    service: "\u041e \u0441\u0435\u0440\u0432\u0438\u0441\u0435",
    howItWorks: "\u041a\u0430\u043a \u044d\u0442\u043e \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442",
    trust: "\u041f\u043e\u0447\u0435\u043c\u0443 \u043d\u0430\u043c \u0434\u043e\u0432\u0435\u0440\u044f\u044e\u0442",
    support: "\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430",
    signIn: "\u0412\u043e\u0439\u0442\u0438",
    newRequest: "\u041d\u043e\u0432\u044b\u0439 \u0437\u0430\u043f\u0440\u043e\u0441",
    dashboard: "\u041f\u0430\u043d\u0435\u043b\u044c",
    profile: "\u041f\u0440\u043e\u0444\u0438\u043b\u044c",
    requestQueue: "\u041e\u0447\u0435\u0440\u0435\u0434\u044c \u0437\u0430\u043f\u0440\u043e\u0441\u043e\u0432",
    userRoles: "\u0420\u043e\u043b\u0438 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439",
    pricingRules: "\u0422\u0430\u0440\u0438\u0444\u044b \u0438 \u043f\u0440\u0430\u0432\u0438\u043b\u0430",
    contentStudio: "\u0421\u0442\u0443\u0434\u0438\u044f \u043a\u043e\u043d\u0442\u0435\u043d\u0442\u0430",
    exitAdmin: "\u0412\u044b\u0439\u0442\u0438 \u0438\u0437 \u0430\u0434\u043c\u0438\u043d\u043a\u0438",
    adminQueue: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043e\u0447\u0435\u0440\u0435\u0434\u044c \u0430\u0434\u043c\u0438\u043d\u0430",
    backToHome: "\u041d\u0430 \u0433\u043b\u0430\u0432\u043d\u0443\u044e",
    account: "\u0410\u043a\u043a\u0430\u0443\u043d\u0442",
    legal: "\u0414\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u044b",
    createAccount: "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442",
    terms: "\u0423\u0441\u043b\u043e\u0432\u0438\u044f \u0441\u0435\u0440\u0432\u0438\u0441\u0430",
    privacy: "\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u0430 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u0438",
    shippingGuide: "\u0413\u0438\u0434 \u043f\u043e \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0435",
  },
  home: {
    heroTitle: "\u041f\u0440\u0435\u043c\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u043f\u043e\u043a\u0443\u043f\u043a\u0438 \u0438\u0437 \u0421\u0428\u0410 \u0438 \u0415\u0432\u0440\u043e\u043f\u044b \u0441 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u043e\u0439 \u0434\u043e \u0432\u0430\u0448\u0435\u0439 \u0434\u0432\u0435\u0440\u0438.",
    heroDescription:
      "Atelier Eight \u2014 \u0432\u0430\u0448 \u043f\u0435\u0440\u0441\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0439 shopping concierge. \u0412\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0443 \u043d\u0430 \u0442\u043e\u0432\u0430\u0440 \u0438\u0437 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u0430 \u0421\u0428\u0410 \u0438\u043b\u0438 \u0415\u0432\u0440\u043e\u043f\u044b, \u0430 \u043c\u044b \u0432\u043e\u0437\u044c\u043c\u0435\u043c \u043d\u0430 \u0441\u0435\u0431\u044f \u0432\u044b\u043a\u0443\u043f, cargo \u0438 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0443 \u0432 \u0423\u0437\u0431\u0435\u043a\u0438\u0441\u0442\u0430\u043d.",
    primaryCta: "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441",
    secondaryCta: "\u041a\u0430\u043a \u044d\u0442\u043e \u0440\u0430\u0431\u043e\u0442\u0430\u0435\u0442",
    processTitle: "\u041f\u0440\u043e\u0446\u0435\u0441\u0441 Atelier",
    processDescription: "\u0427\u0435\u0442\u044b\u0440\u0435 \u043f\u043e\u043d\u044f\u0442\u043d\u044b\u0445 \u0448\u0430\u0433\u0430, \u0447\u0442\u043e\u0431\u044b \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u044c \u0438\u043c\u0435\u043d\u043d\u043e \u0442\u043e, \u0447\u0442\u043e \u0432\u044b \u0445\u043e\u0442\u0438\u0442\u0435.",
    processSteps: [
      { title: "\u0412\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0443", text: "\u041e\u0442\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0443 \u043d\u0430 \u0442\u043e\u0432\u0430\u0440 \u0438\u0437 \u043d\u0430\u0434\u0435\u0436\u043d\u043e\u0433\u043e \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u0430." },
      { title: "\u041c\u044b \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u043c", text: "\u041d\u0430\u0448\u0430 \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442 \u0442\u043e\u0432\u0430\u0440 \u0438 \u043f\u043e\u0434\u0433\u043e\u0442\u043e\u0432\u0438\u0442 \u0438\u0442\u043e\u0433\u043e\u0432\u0443\u044e \u0441\u0443\u043c\u043c\u0443." },
      { title: "\u041c\u044b \u0432\u044b\u043a\u0443\u043f\u0438\u043c", text: "\u041f\u043e\u0441\u043b\u0435 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f \u043c\u044b \u0432\u044b\u043a\u0443\u043f\u0430\u0435\u043c \u0442\u043e\u0432\u0430\u0440 \u0438 \u0431\u0435\u0440\u0435\u043c \u043b\u043e\u0433\u0438\u0441\u0442\u0438\u043a\u0443 \u043d\u0430 \u0441\u0435\u0431\u044f." },
      { title: "\u0414\u043e\u0441\u0442\u0430\u0432\u043a\u0430", text: "\u041e\u0442\u0441\u043b\u0435\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u043f\u0443\u0442\u044c \u0437\u0430\u043a\u0430\u0437\u0430 \u0434\u043e \u043f\u043e\u043b\u0443\u0447\u0435\u043d\u0438\u044f \u0432 \u0423\u0437\u0431\u0435\u043a\u0438\u0441\u0442\u0430\u043d\u0435." },
    ],
    trustTitle: "\u041f\u043e\u0447\u0435\u043c\u0443 Atelier Eight?",
    trustDescription:
      "\u041c\u044b \u0441\u0435\u0440\u0432\u0438\u0441\u043d\u0430\u044f \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u044f. \u0412\u044b \u043d\u0435 \u043f\u043e\u043a\u0443\u043f\u0430\u0435\u0442\u0435 \u0443 \u0431\u0435\u0437\u043b\u0438\u0447\u043d\u043e\u0433\u043e \u043c\u0430\u0440\u043a\u0435\u0442\u043f\u043b\u0435\u0439\u0441\u0430 \u2014 \u0432\u044b \u043f\u043e\u0440\u0443\u0447\u0430\u0435\u0442\u0435 \u043f\u043e\u043a\u0443\u043f\u043a\u0443 \u043a\u043e\u043c\u0430\u043d\u0434\u0435, \u043a\u043e\u0442\u043e\u0440\u0430\u044f \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0430\u0435\u0442 \u0435\u0435 \u0434\u043e \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438.",
    trustCards: [
      { title: "\u041f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u0430\u044f \u0446\u0435\u043d\u0430", text: "\u041c\u044b \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u043c \u043e\u0436\u0438\u0434\u0430\u0435\u043c\u0443\u044e \u0438\u0442\u043e\u0433\u043e\u0432\u0443\u044e \u0441\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c \u0434\u043e \u043e\u043f\u043b\u0430\u0442\u044b." },
      { title: "\u041f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043d\u0430\u044f \u043f\u043e\u0434\u043b\u0438\u043d\u043d\u043e\u0441\u0442\u044c", text: "\u041c\u044b \u043e\u0442\u0434\u0430\u0435\u043c \u043f\u0440\u0438\u043e\u0440\u0438\u0442\u0435\u0442 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u043c \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u0430\u043c \u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043d\u044b\u043c \u0440\u0438\u0442\u0435\u0439\u043b\u0435\u0440\u0430\u043c." },
      { title: "\u041f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 \u043b\u044e\u0434\u0435\u0439", text: "\u041d\u0430\u0448\u0430 \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u0441\u043e\u043f\u0440\u043e\u0432\u043e\u0436\u0434\u0430\u0435\u0442 \u0437\u0430\u043a\u0430\u0437 \u043d\u0430 \u0432\u0441\u0435\u043c \u043f\u0443\u0442\u0438." },
    ],
  },
  auth: {
    signInTitle: "\u0421 \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0435\u043d\u0438\u0435\u043c",
    signUpTitle: "\u0421\u043e\u0437\u0434\u0430\u0439\u0442\u0435 \u0430\u043a\u043a\u0430\u0443\u043d\u0442",
    signInDescription: "\u0412\u043e\u0439\u0434\u0438\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441\u0430\u043c\u0438, \u043e\u0442\u0441\u043b\u0435\u0436\u0438\u0432\u0430\u0442\u044c \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f \u0438 \u0432\u0438\u0434\u0435\u0442\u044c \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u044f concierge-\u043a\u043e\u043c\u0430\u043d\u0434\u044b.",
    signUpDescription: "\u0421\u043e\u0437\u0434\u0430\u0439\u0442\u0435 \u0430\u043a\u043a\u0430\u0443\u043d\u0442 Atelier Eight, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441\u044b \u0438 \u0443\u043f\u0440\u0430\u0432\u043b\u044f\u0442\u044c \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u043e\u0439.",
    firstName: "\u0418\u043c\u044f",
    lastName: "\u0424\u0430\u043c\u0438\u043b\u0438\u044f",
    email: "\u042d\u043b\u0435\u043a\u0442\u0440\u043e\u043d\u043d\u0430\u044f \u043f\u043e\u0447\u0442\u0430",
    phone: "\u0422\u0435\u043b\u0435\u0444\u043e\u043d",
    password: "\u041f\u0430\u0440\u043e\u043b\u044c",
    confirmPassword: "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043f\u0430\u0440\u043e\u043b\u044c",
    passwordsDoNotMatch: "\u041f\u0430\u0440\u043e\u043b\u0438 \u043d\u0435 \u0441\u043e\u0432\u043f\u0430\u0434\u0430\u044e\u0442.",
    authFailed: "\u0421\u0435\u0439\u0447\u0430\u0441 \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0432\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u044c \u0430\u0432\u0442\u043e\u0440\u0438\u0437\u0430\u0446\u0438\u044e.",
    serverRetry: "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c\u0441\u044f \u043a \u0441\u0435\u0440\u0432\u0435\u0440\u0443. \u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437.",
    signingIn: "\u0412\u0445\u043e\u0434...",
    creatingAccount: "\u0421\u043e\u0437\u0434\u0430\u0435\u043c \u0430\u043a\u043a\u0430\u0443\u043d\u0442...",
    signIn: "\u0412\u043e\u0439\u0442\u0438",
    createAccount: "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442",
    noAccountYet: "\u0415\u0449\u0435 \u043d\u0435\u0442 \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430?",
    alreadyHaveAccount: "\u0423\u0436\u0435 \u0435\u0441\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442?",
    createOne: "\u0421\u043e\u0437\u0434\u0430\u0442\u044c",
  },
  support: {
    title: "\u0427\u0435\u043c \u043c\u044b \u043c\u043e\u0436\u0435\u043c \u043f\u043e\u043c\u043e\u0447\u044c?",
    description: "\u041d\u0430\u0448\u0430 concierge-\u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043f\u043e\u043c\u043e\u0436\u0435\u0442 \u0432\u0430\u043c \u043d\u0430 \u043a\u0430\u0436\u0434\u043e\u043c \u044d\u0442\u0430\u043f\u0435 \u043c\u0435\u0436\u0434\u0443\u043d\u0430\u0440\u043e\u0434\u043d\u043e\u0439 \u043f\u043e\u043a\u0443\u043f\u043a\u0438.",
    chatTitle: "\u0427\u0430\u0442 \u0441 concierge",
    chatDescription: "\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443 \u0447\u0435\u0440\u0435\u0437 Telegram \u0438\u043b\u0438 WhatsApp \u0432 \u0440\u0430\u0431\u043e\u0447\u0435\u0435 \u0432\u0440\u0435\u043c\u044f.",
    telegram: "Telegram",
    whatsapp: "WhatsApp",
    callTitle: "\u0417\u0432\u043e\u043d\u043e\u043a \u0432 \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0443",
    callDescription: "\u0421\u0432\u044f\u0436\u0438\u0442\u0435\u0441\u044c \u0441 \u0430\u0433\u0435\u043d\u0442\u043e\u043c \u043f\u043e \u0441\u0440\u043e\u0447\u043d\u044b\u043c \u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u043e\u0431 \u043e\u043f\u043b\u0430\u0442\u0435 \u0438\u043b\u0438 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0435.",
    officeLabel: "\u0422\u0430\u0448\u043a\u0435\u043d\u0442\u0441\u043a\u0438\u0439 \u043e\u0444\u0438\u0441",
    linksTitle: "\u041a\u0430\u043a \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0441\u0441\u044b\u043b\u043a\u0443 \u043d\u0430 \u0442\u043e\u0432\u0430\u0440",
    linksDescription: "\u0414\u043b\u044f \u0431\u044b\u0441\u0442\u0440\u043e\u0433\u043e \u0438 \u0442\u043e\u0447\u043d\u043e\u0433\u043e \u0440\u0430\u0441\u0447\u0435\u0442\u0430 \u043f\u0440\u0438\u0441\u044b\u043b\u0430\u0439\u0442\u0435 \u043f\u0440\u044f\u043c\u044b\u0435 \u0441\u0441\u044b\u043b\u043a\u0438 \u043d\u0430 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u0431\u0440\u0435\u043d\u0434\u044b \u0438\u043b\u0438 \u043a\u0440\u0443\u043f\u043d\u044b\u0445 \u043f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043d\u044b\u0445 \u0440\u0438\u0442\u0435\u0439\u043b\u0435\u0440\u043e\u0432.",
    officialStoresTitle: "\u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u044b",
    unofficialStoresTitle: "\u041d\u0435\u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 / \u043c\u0430\u0440\u043a\u0435\u0442\u043f\u043b\u0435\u0439\u0441\u044b",
    officialStores: ["zara.com/us", "ralphlauren.com", "sephora.com", "net-a-porter.com"],
    unofficialStores: ["ebay.com", "Random Instagram shops", "Unverified resellers"],
    paymentTitle: "\u041e\u043f\u043b\u0430\u0442\u0430 \u0438 \u043f\u0440\u043e\u0446\u0435\u0441\u0441",
    paymentFaqs: [
      {
        title: "\u041a\u043e\u0433\u0434\u0430 \u044f \u043f\u043b\u0430\u0447\u0443?",
        text: "\u0412\u044b \u043e\u043f\u043b\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0435 \u0437\u0430\u043a\u0430\u0437 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u043e\u0441\u043b\u0435 \u0442\u043e\u0433\u043e, \u043a\u0430\u043a \u043d\u0430\u0448\u0430 \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442 \u0441\u0441\u044b\u043b\u043a\u0438, \u043d\u0430\u043b\u0438\u0447\u0438\u0435 \u0438 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0438\u0442\u043e\u0433\u043e\u0432\u0443\u044e \u0441\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c \u0432 UZS.",
      },
      {
        title: "\u0427\u0442\u043e \u0432\u0445\u043e\u0434\u0438\u0442 \u0432 \u0438\u0442\u043e\u0433\u043e\u0432\u0443\u044e \u0441\u0443\u043c\u043c\u0443?",
        text: "\u0426\u0435\u043d\u0430 \u0442\u043e\u0432\u0430\u0440\u0430, \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0430 \u043f\u043e \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u0443 \u0438\u043b\u0438 \u043d\u0430\u043b\u043e\u0433, \u043c\u0435\u0436\u0434\u0443\u043d\u0430\u0440\u043e\u0434\u043d\u043e\u0435 cargo \u0438 \u0441\u0435\u0440\u0432\u0438\u0441\u043d\u044b\u0439 \u0441\u0431\u043e\u0440 Atelier Eight.",
      },
      {
        title: "\u0421\u043a\u043e\u043b\u044c\u043a\u043e \u0437\u0430\u043d\u0438\u043c\u0430\u0435\u0442 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0430?",
        text: "\u0417\u0430\u043a\u0430\u0437\u044b \u0438\u0437 \u0421\u0428\u0410 \u043e\u0431\u044b\u0447\u043d\u043e \u043f\u0440\u0438\u0431\u044b\u0432\u0430\u044e\u0442 \u0437\u0430 10-14 \u0440\u0430\u0431\u043e\u0447\u0438\u0445 \u0434\u043d\u0435\u0439 \u043f\u043e\u0441\u043b\u0435 \u043f\u043e\u0441\u0442\u0443\u043f\u043b\u0435\u043d\u0438\u044f \u043d\u0430 \u043d\u0430\u0448 \u0437\u0430\u0440\u0443\u0431\u0435\u0436\u043d\u044b\u0439 \u0441\u043a\u043b\u0430\u0434, \u0430 \u0437\u0430\u043a\u0430\u0437\u044b \u0438\u0437 \u0415\u0421 \u2014 \u0437\u0430 7-10 \u0434\u043d\u0435\u0439.",
      },
    ],
  },
  dashboard: {
    welcomeBack: "\u0421 \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0435\u043d\u0438\u0435\u043c",
    overview: "\u0417\u0434\u0435\u0441\u044c \u0441\u043e\u0431\u0440\u0430\u043d\u044b \u0432\u0430\u0448\u0438 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u0437\u0430\u043f\u0440\u043e\u0441\u044b \u0438 concierge-\u0437\u0430\u043a\u0430\u0437\u044b.",
    activeOrders: "\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0435 \u0437\u0430\u043a\u0430\u0437\u044b",
    currentlyInProgress: "\u0421\u0435\u0439\u0447\u0430\u0441 \u0432 \u043f\u0440\u043e\u0446\u0435\u0441\u0441\u0435",
    pendingEstimates: "\u041e\u0436\u0438\u0434\u0430\u044e\u0449\u0438\u0435 \u0440\u0430\u0441\u0447\u0435\u0442\u0430",
    awaitingConfirmation: "\u041e\u0436\u0438\u0434\u0430\u044e\u0449\u0438\u0435 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f",
    profileDetails: "\u0414\u0430\u043d\u043d\u044b\u0435 \u043f\u0440\u043e\u0444\u0438\u043b\u044f",
    preferredLanguage: "\u041f\u0440\u0435\u0434\u043f\u043e\u0447\u0438\u0442\u0430\u0435\u043c\u044b\u0439 \u044f\u0437\u044b\u043a",
    manageProfile: "\u0423\u043f\u0440\u0430\u0432\u043b\u044f\u0442\u044c \u043f\u0440\u043e\u0444\u0438\u043b\u0435\u043c",
    activeRequestsOrders: "\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0435 \u0437\u0430\u043f\u0440\u043e\u0441\u044b \u0438 \u0437\u0430\u043a\u0430\u0437\u044b",
    noRequests: "\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 \u0437\u0430\u043f\u0440\u043e\u0441\u043e\u0432. \u0421\u043e\u0437\u0434\u0430\u0439\u0442\u0435 \u043f\u0435\u0440\u0432\u044b\u0439 concierge-\u0437\u0430\u043a\u0430\u0437, \u0447\u0442\u043e\u0431\u044b \u0443\u0432\u0438\u0434\u0435\u0442\u044c \u0435\u0433\u043e \u0437\u0434\u0435\u0441\u044c.",
    submitted: "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d",
    viewStatus: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0441\u0442\u0430\u0442\u0443\u0441",
    orders: "\u0417\u0430\u043a\u0430\u0437\u044b",
    noOrders: "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u043d\u044b\u0435 \u0437\u0430\u043a\u0430\u0437\u044b \u043f\u043e\u044f\u0432\u044f\u0442\u0441\u044f \u0437\u0434\u0435\u0441\u044c, \u043a\u043e\u0433\u0434\u0430 \u0432\u0430\u0448\u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u044b \u043f\u0435\u0440\u0435\u0439\u0434\u0443\u0442 \u043a \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u043c\u0443 \u044d\u0442\u0430\u043f\u0443.",
    created: "\u0421\u043e\u0437\u0434\u0430\u043d",
    viewOrder: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0437\u0430\u043a\u0430\u0437",
    noContact: "\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u043d\u044b\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u0435\u0449\u0435 \u043d\u0435 \u0437\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u044b",
  },
  profile: {
    title: "\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u043f\u0440\u043e\u0444\u0438\u043b\u044f",
    description: "\u0423\u043f\u0440\u0430\u0432\u043b\u044f\u0439\u0442\u0435 \u043b\u0438\u0447\u043d\u044b\u043c\u0438 \u0434\u0430\u043d\u043d\u044b\u043c\u0438 \u0438 \u043f\u0440\u0435\u0434\u043f\u043e\u0447\u0442\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u043c\u0438 \u0441\u043f\u043e\u0441\u043e\u0431\u0430\u043c\u0438 \u0441\u0432\u044f\u0437\u0438.",
    security: "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0441\u0442\u044c",
    personalDetails: "\u041b\u0438\u0447\u043d\u044b\u0435 \u0434\u0430\u043d\u043d\u044b\u0435",
    contactPreferences: "\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u044b \u0438 \u043f\u0440\u0435\u0434\u043f\u043e\u0447\u0442\u0435\u043d\u0438\u044f",
    firstName: "\u0418\u043c\u044f",
    lastName: "\u0424\u0430\u043c\u0438\u043b\u0438\u044f",
    emailAddress: "Email",
    phoneNumber: "\u0422\u0435\u043b\u0435\u0444\u043e\u043d",
    preferredLanguage: "\u041f\u0440\u0435\u0434\u043f\u043e\u0447\u0442\u0438\u0442\u0430\u0435\u043c\u044b\u0439 \u044f\u0437\u044b\u043a",
    telegramUsername: "Telegram username",
    preferredContactMethod: "\u041f\u0440\u0435\u0434\u043f\u043e\u0447\u0438\u0442\u0430\u0435\u043c\u044b\u0439 \u0441\u043f\u043e\u0441\u043e\u0431 \u0441\u0432\u044f\u0437\u0438",
    whatsappNumber: "WhatsApp",
    deliveryAddress: "\u0410\u0434\u0440\u0435\u0441 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438",
    recipientName: "\u0418\u043c\u044f \u043f\u043e\u043b\u0443\u0447\u0430\u0442\u0435\u043b\u044f",
    deliveryPhone: "\u0422\u0435\u043b\u0435\u0444\u043e\u043d \u0434\u043b\u044f \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438",
    country: "\u0421\u0442\u0440\u0430\u043d\u0430",
    streetAddress: "\u0423\u043b\u0438\u0446\u0430 \u0438 \u0434\u043e\u043c",
    addressLine2: "\u0410\u0434\u0440\u0435\u0441\u043d\u0430\u044f \u0441\u0442\u0440\u043e\u043a\u0430 2",
    city: "\u0413\u043e\u0440\u043e\u0434",
    region: "\u0420\u0435\u0433\u0438\u043e\u043d",
    postalCode: "\u041f\u043e\u0447\u0442\u043e\u0432\u044b\u0439 \u0438\u043d\u0434\u0435\u043a\u0441",
    saveChanges: "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c",
    saving: "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435...",
    profileSaveError: "\u0421\u0435\u0439\u0447\u0430\u0441 \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043f\u0440\u043e\u0444\u0438\u043b\u044c.",
    profileSaveSuccess: "\u041f\u0440\u043e\u0444\u0438\u043b\u044c \u0443\u0441\u043f\u0435\u0448\u043d\u043e \u043e\u0431\u043d\u043e\u0432\u043b\u0451\u043d.",
    passwordCurrent: "\u0422\u0435\u043a\u0443\u0449\u0438\u0439 \u043f\u0430\u0440\u043e\u043b\u044c",
    passwordNew: "\u041d\u043e\u0432\u044b\u0439 \u043f\u0430\u0440\u043e\u043b\u044c",
    passwordConfirmNew: "\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u0435 \u043d\u043e\u0432\u044b\u0439 \u043f\u0430\u0440\u043e\u043b\u044c",
    updatePassword: "\u041e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u043f\u0430\u0440\u043e\u043b\u044c",
    updatingPassword: "\u041e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435...",
    passwordSaveError: "\u0421\u0435\u0439\u0447\u0430\u0441 \u043d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u044c \u043f\u0430\u0440\u043e\u043b\u044c.",
    passwordSaveSuccess: "\u041f\u0430\u0440\u043e\u043b\u044c \u0443\u0441\u043f\u0435\u0448\u043d\u043e \u043e\u0431\u043d\u043e\u0432\u043b\u0451\u043d.",
  },
  adminQueue: {
    title: "\u041e\u0447\u0435\u0440\u0435\u0434\u044c \u0437\u0430\u043f\u0440\u043e\u0441\u043e\u0432",
    description: "\u0423\u043f\u0440\u0430\u0432\u043b\u044f\u0439\u0442\u0435 \u0432\u0445\u043e\u0434\u044f\u0449\u0438\u043c\u0438 \u0437\u0430\u043f\u0440\u043e\u0441\u0430\u043c\u0438 \u0438 \u043e\u0446\u0435\u043d\u043a\u0430\u043c\u0438.",
    searchPlaceholder: "\u041f\u043e\u0438\u0441\u043a \u043f\u043e batch, \u0442\u043e\u0432\u0430\u0440\u0443 \u0438\u043b\u0438 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u0443...",
    allStatuses: "\u0412\u0441\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u044b",
    apply: "\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c",
    reset: "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c",
    needsReview: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438",
    pendingEstimate: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442 \u0440\u0430\u0441\u0447\u0435\u0442\u0430",
    chatNeeded: "\u041d\u0443\u0436\u0435\u043d \u0447\u0430\u0442",
    matchingRequests: "\u0421\u043e\u0432\u043f\u0430\u0432\u0448\u0438\u0435 \u0437\u0430\u043f\u0440\u043e\u0441\u044b",
    showingFiltered: "\u041f\u043e\u043a\u0430\u0437\u0430\u043d\u043e {filtered} \u0438\u0437 {total} \u0437\u0430\u043f\u0440\u043e\u0441\u043e\u0432",
    showingAll: "\u041f\u043e\u043a\u0430\u0437\u0430\u043d\u044b \u0432\u0441\u0435 {total} \u0437\u0430\u043f\u0440\u043e\u0441\u043e\u0432",
    batchSummary: "ID \u043f\u0430\u0440\u0442\u0438\u0438 / \u0421\u0432\u043e\u0434\u043a\u0430",
    items: "\u0422\u043e\u0432\u0430\u0440\u044b",
    status: "\u0421\u0442\u0430\u0442\u0443\u0441",
    submitted: "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d",
    action: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
    review: "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c",
    noMatches: "\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e. \u0418\u0437\u043c\u0435\u043d\u0438\u0442\u0435 \u043f\u043e\u0438\u0441\u043a \u0438\u043b\u0438 \u0441\u0431\u0440\u043e\u0441\u044c\u0442\u0435 \u0444\u0438\u043b\u044c\u0442\u0440\u044b.",
    itemsLabel: "\u0442\u043e\u0432\u0430\u0440\u0430",
    requireReview: "\u0442\u0440\u0435\u0431\u0443\u044e\u0442 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438",
    knownStorePending: "\u041c\u0430\u0433\u0430\u0437\u0438\u043d \u0435\u0449\u0435 \u0443\u0442\u043e\u0447\u043d\u044f\u0435\u0442\u0441\u044f",
    paymentPrefix: "\u041e\u043f\u043b\u0430\u0442\u0430",
  },
  adminUsers: {
    title: "\u0420\u043e\u043b\u0438 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439",
    description: "\u041f\u043e\u0432\u044b\u0448\u0430\u0439\u0442\u0435 \u043a\u043b\u0438\u0435\u043d\u0442\u043e\u0432 \u0434\u043e \u0434\u043e\u0441\u0442\u0443\u043f\u0430 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0430 \u0438\u043b\u0438 \u0432\u043e\u0437\u0432\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u043e\u0432 \u043a \u0440\u043e\u043b\u0438 \u043a\u043b\u0438\u0435\u043d\u0442\u0430.",
    searchPlaceholder: "\u041f\u043e\u0438\u0441\u043a \u043f\u043e email, \u0438\u043c\u0435\u043d\u0438 \u0438\u043b\u0438 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0443...",
    search: "\u041f\u043e\u0438\u0441\u043a",
    reset: "\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c",
    totalUsers: "\u0412\u0441\u0435\u0433\u043e \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439",
    admins: "\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u044b",
    customers: "\u041a\u043b\u0438\u0435\u043d\u0442\u044b",
    matches: "\u0421\u043e\u0432\u043f\u0430\u0434\u0435\u043d\u0438\u044f",
    showingMatched: "\u041f\u043e\u043a\u0430\u0437\u0430\u043d\u043e {count} \u043d\u0430\u0439\u0434\u0435\u043d\u043d\u044b\u0445 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439",
    showingAll: "\u041f\u043e\u043a\u0430\u0437\u0430\u043d\u044b \u0432\u0441\u0435 {count} \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438",
    user: "\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c",
    contact: "\u041a\u043e\u043d\u0442\u0430\u043a\u0442",
    role: "\u0420\u043e\u043b\u044c",
    created: "\u0421\u043e\u0437\u0434\u0430\u043d",
    action: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
    unnamedUser: "\u0411\u0435\u0437 \u0438\u043c\u0435\u043d\u0438",
    noEmail: "\u041d\u0435\u0442 email",
    noPhone: "\u041d\u0435\u0442 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430",
    language: "\u042f\u0437\u044b\u043a",
    makeAdmin: "\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0430\u0434\u043c\u0438\u043d\u043e\u043c",
    makeCustomer: "\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u043a\u043b\u0438\u0435\u043d\u0442\u043e\u043c",
    noUsers: "\u041f\u043e \u044d\u0442\u043e\u043c\u0443 \u0437\u0430\u043f\u0440\u043e\u0441\u0443 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438 \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u044b.",
  },
  adminPricing: {
    title: "\u0422\u0430\u0440\u0438\u0444\u044b \u0438 \u043f\u0440\u0430\u0432\u0438\u043b\u0430",
    description: "\u0423\u043f\u0440\u0430\u0432\u043b\u044f\u0439\u0442\u0435 \u0431\u0430\u0437\u043e\u0432\u044b\u043c\u0438 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u043c\u0438 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0439, \u0442\u0430\u0440\u0438\u0444\u0430\u043c\u0438 cargo \u0438 \u0441\u0435\u0440\u0432\u0438\u0441\u043d\u043e\u0439 \u043d\u0430\u0446\u0435\u043d\u043a\u043e\u0439 \u0434\u043b\u044f concierge-\u043a\u043e\u043c\u0430\u043d\u0434\u044b.",
    backToQueue: "\u041d\u0430\u0437\u0430\u0434 \u043a \u043e\u0447\u0435\u0440\u0435\u0434\u0438",
    activeCategories: "\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0435 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438",
    avgCargo: "\u0421\u0440\u0435\u0434\u043d\u0438\u0439 cargo / \u043a\u0433",
    avgServiceFee: "\u0421\u0440\u0435\u0434\u043d\u044f\u044f \u0441\u0435\u0440\u0432\u0438\u0441\u043d\u0430\u044f \u043d\u0430\u0446\u0435\u043d\u043a\u0430",
    trackedDomains: "\u041e\u0442\u0441\u043b\u0435\u0436\u0438\u0432\u0430\u0435\u043c\u044b\u0435 \u0434\u043e\u043c\u0435\u043d\u044b",
    activeCategoriesHelp: "\u0411\u0430\u0437\u043e\u0432\u044b\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0439, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u0445\u0440\u0430\u043d\u044f\u0442\u0441\u044f \u0432 pricing engine.",
    avgCargoHelp: "\u0421\u0440\u0435\u0434\u043d\u044f\u044f \u0441\u0442\u0430\u0432\u043a\u0430 cargo \u043f\u043e \u0442\u0435\u043a\u0443\u0449\u0438\u043c \u043f\u0440\u0430\u0432\u0438\u043b\u0430\u043c \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0439.",
    avgServiceFeeHelp: "\u0411\u0430\u0437\u043e\u0432\u0430\u044f \u0441\u0435\u0440\u0432\u0438\u0441\u043d\u0430\u044f \u043d\u0430\u0446\u0435\u043d\u043a\u0430 \u0434\u043b\u044f \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u0445 \u0440\u0430\u0441\u0447\u0435\u0442\u043e\u0432.",
    trackedDomainsHelp: "Hostnames \u0441 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u043d\u044b\u043c\u0438 trust rules \u0434\u043b\u044f estimate engine.",
    categoryDefaults: "\u0411\u0430\u0437\u043e\u0432\u044b\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0439",
    weight: "\u0412\u0435\u0441 (g)",
    cargoPerKg: "Cargo / kg",
    servicePercent: "Service %",
    riskPercent: "Risk %",
    minDays: "\u041c\u0438\u043d. \u0434\u043d\u0435\u0439",
    maxDays: "\u041c\u0430\u043a\u0441. \u0434\u043d\u0435\u0439",
    save: "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c",
    domainRulesTitle: "\u041f\u0440\u0430\u0432\u0438\u043b\u0430 \u0434\u043e\u0432\u0435\u0440\u0438\u044f \u0434\u043b\u044f \u0434\u043e\u043c\u0435\u043d\u043e\u0432 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u043e\u0432",
    domainRulesDescription: "\u0423\u043a\u0430\u0436\u0438\u0442\u0435, \u043a\u0430\u043a\u0438\u0435 hostnames \u0441\u0447\u0438\u0442\u0430\u0442\u044c trusted stores, marketplaces \u0438\u043b\u0438 \u0438\u0441\u0442\u043e\u0447\u043d\u0438\u043a\u0430\u043c\u0438 \u0442\u043e\u043b\u044c\u043a\u043e \u0434\u043b\u044f \u0440\u0443\u0447\u043d\u043e\u0439 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438.",
    reviewOnlyActive: "\u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0445 review-only \u0434\u043e\u043c\u0435\u043d\u043e\u0432: {count}",
    hostname: "Hostname",
    trustLevel: "\u0423\u0440\u043e\u0432\u0435\u043d\u044c \u0434\u043e\u0432\u0435\u0440\u0438\u044f",
    teamNote: "\u0417\u0430\u043c\u0435\u0442\u043a\u0430 \u043a\u043e\u043c\u0430\u043d\u0434\u044b",
    active: "Active",
    trusted: "\u041d\u0430\u0434\u0435\u0436\u043d\u044b\u0439",
    marketplace: "Marketplace",
    reviewOnly: "Review Only",
    sourceHint: "\u041a\u0430\u043a ops-\u043a\u043e\u043c\u0430\u043d\u0434\u0435 \u0441\u0442\u043e\u0438\u0442 \u0440\u0430\u0431\u043e\u0442\u0430\u0442\u044c \u0441 \u044d\u0442\u0438\u043c \u0438\u0441\u0442\u043e\u0447\u043d\u0438\u043a\u043e\u043c?",
    newHostname: "\u041d\u043e\u0432\u044b\u0439 hostname",
    optionalNote: "\u041d\u0435\u043e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u0430\u044f \u0437\u0430\u043c\u0435\u0442\u043a\u0430 \u0434\u043b\u044f ops",
    addRule: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043f\u0440\u0430\u0432\u0438\u043b\u043e",
    quoteRules: "\u041f\u0440\u0430\u0432\u0438\u043b\u0430 \u043a\u043e\u0442\u0438\u0440\u043e\u0432\u043e\u043a",
    operationalNotes: "\u041e\u043f\u0435\u0440\u0430\u0446\u0438\u043e\u043d\u043d\u044b\u0435 \u0437\u0430\u043c\u0435\u0442\u043a\u0438",
    quoteRuleItems: [
      "\u0421\u0441\u044b\u043b\u043a\u0438 \u043d\u0430 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 stores \u0434\u043e\u043b\u0436\u043d\u044b \u0438\u0434\u0442\u0438 \u043f\u043e \u0441\u0430\u043c\u043e\u043c\u0443 \u0431\u044b\u0441\u0442\u0440\u043e\u043c\u0443 pricing path.",
      "\u041d\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043d\u044b\u0435 \u0438\u043b\u0438 review-only domains \u0434\u043e\u043b\u0436\u043d\u044b \u0438\u0434\u0442\u0438 \u0432 review \u0438\u043b\u0438 chat, \u043d\u0435 auto-confirm.",
      "Grand total \u043d\u0435 \u043f\u043e\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442\u0441\u044f, \u043f\u043e\u043a\u0430 \u0445\u043e\u0442\u044f \u0431\u044b \u043e\u0434\u0438\u043d item \u0435\u0449\u0435 \u0431\u0435\u0437 clean estimate.",
    ],
    operationalNotesBody:
      "\u0418\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f \u0437\u0434\u0435\u0441\u044c \u0432\u043b\u0438\u044f\u044e\u0442 \u043d\u0430 future automated estimates. \u0423 existing requests \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f estimate snapshots, \u0447\u0442\u043e \u043f\u043e\u043c\u043e\u0433\u0430\u0435\u0442 audit pricing \u0438 trust-rule changes.",
  },
  adminContent: {
    title: "\u0421\u0442\u0443\u0434\u0438\u044f \u043a\u043e\u043d\u0442\u0435\u043d\u0442\u0430",
    description: "\u0423\u043f\u0440\u0430\u0432\u043b\u044f\u0439\u0442\u0435 \u0440\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u0443\u0435\u043c\u044b\u043c \u043a\u043e\u043d\u0442\u0435\u043d\u0442\u043e\u043c \u0434\u043b\u044f homepage, support, footer, \u0431\u0440\u0435\u043d\u0434\u0430 \u0438 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u043e\u0432 \u0431\u0435\u0437 \u043f\u0440\u0430\u0432\u043e\u043a \u043a\u043e\u0434\u0430.",
    sharedSettings: "\u041e\u0431\u0449\u0438\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0441\u0430\u0439\u0442\u0430",
    sharedHelp: "\u042d\u0442\u0438 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0432\u043b\u0438\u044f\u044e\u0442 \u043d\u0430 \u043e\u0431\u0449\u0438\u0439 \u0431\u0440\u0435\u043d\u0434\u0438\u043d\u0433, \u0444\u0443\u0442\u0435\u0440, \u0441\u0441\u044b\u043b\u043a\u0438 \u0438 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u044b support \u043d\u0430 public-\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430\u0445.",
    localizedSection: "\u041b\u043e\u043a\u0430\u043b\u0438\u0437\u043e\u0432\u0430\u043d\u043d\u044b\u0439 \u043a\u043e\u043d\u0442\u0435\u043d\u0442",
    saveSection: "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0431\u043b\u043e\u043a",
    localeLabel: "\u042f\u0437\u044b\u043a",
    brandName: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u0431\u0440\u0435\u043d\u0434\u0430",
    adminBrandName: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 admin-\u0431\u0440\u0435\u043d\u0434\u0430",
    brandTagline: "\u0421\u043b\u043e\u0433\u0430\u043d \u0431\u0440\u0435\u043d\u0434\u0430",
    footerDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 footer",
    footerServiceTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u043e\u043b\u043e\u043d\u043a\u0438 service \u0432 footer",
    footerAccountTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u043e\u043b\u043e\u043d\u043a\u0438 account \u0432 footer",
    footerLegalTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u043e\u043b\u043e\u043d\u043a\u0438 legal \u0432 footer",
    logoImageUrl: "URL \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0430",
    supportPhone: "\u0422\u0435\u043b\u0435\u0444\u043e\u043d support",
    telegramUrl: "Telegram URL",
    whatsappUrl: "WhatsApp URL",
    footerTermsUrl: "Footer Terms URL",
    footerPrivacyUrl: "Footer Privacy URL",
    footerShippingGuideUrl: "Footer Shipping Guide URL",
    heroTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a hero",
    heroDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 hero",
    primaryCtaLabel: "\u0422\u0435\u043a\u0441\u0442 primary CTA",
    secondaryCtaLabel: "\u0422\u0435\u043a\u0441\u0442 secondary CTA",
    heroImageUrl: "URL hero-\u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f",
    processTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0431\u043b\u043e\u043a\u0430 \u043f\u0440\u043e\u0446\u0435\u0441\u0441\u0430",
    processDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0431\u043b\u043e\u043a\u0430 \u043f\u0440\u043e\u0446\u0435\u0441\u0441\u0430",
    processStep1Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0448\u0430\u0433\u0430 1",
    processStep1Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0448\u0430\u0433\u0430 1",
    processStep2Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0448\u0430\u0433\u0430 2",
    processStep2Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0448\u0430\u0433\u0430 2",
    processStep3Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0448\u0430\u0433\u0430 3",
    processStep3Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0448\u0430\u0433\u0430 3",
    processStep4Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0448\u0430\u0433\u0430 4",
    processStep4Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0448\u0430\u0433\u0430 4",
    trustTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0431\u043b\u043e\u043a\u0430 \u0434\u043e\u0432\u0435\u0440\u0438\u044f",
    trustDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0431\u043b\u043e\u043a\u0430 \u0434\u043e\u0432\u0435\u0440\u0438\u044f",
    trustCard1Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0434\u043e\u0432\u0435\u0440\u0438\u044f 1",
    trustCard1Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0434\u043e\u0432\u0435\u0440\u0438\u044f 1",
    trustCard2Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0434\u043e\u0432\u0435\u0440\u0438\u044f 2",
    trustCard2Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0434\u043e\u0432\u0435\u0440\u0438\u044f 2",
    trustCard3Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0434\u043e\u0432\u0435\u0440\u0438\u044f 3",
    trustCard3Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0434\u043e\u0432\u0435\u0440\u0438\u044f 3",
    supportTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a support",
    supportDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 support",
    chatTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0447\u0430\u0442\u0430",
    chatDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0447\u0430\u0442\u0430",
    callTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0437\u0432\u043e\u043d\u043a\u0430",
    callDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0438 \u0437\u0432\u043e\u043d\u043a\u0430",
    officeLabel: "\u041c\u0435\u0442\u043a\u0430 \u043e\u0444\u0438\u0441\u0430",
    linksTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0431\u043b\u043e\u043a\u0430 \u043e \u0441\u0441\u044b\u043b\u043a\u0430\u0445",
    linksDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0431\u043b\u043e\u043a\u0430 \u043e \u0441\u0441\u044b\u043b\u043a\u0430\u0445",
    officialStoresTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0431\u043b\u043e\u043a\u0430 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u043e\u0432",
    officialStore1: "\u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0433\u0430\u0437\u0438\u043d 1",
    officialStore2: "\u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0433\u0430\u0437\u0438\u043d 2",
    officialStore3: "\u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0433\u0430\u0437\u0438\u043d 3",
    officialStore4: "\u041e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0433\u0430\u0437\u0438\u043d 4",
    unofficialStoresTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0431\u043b\u043e\u043a\u0430 \u043d\u0435\u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u043e\u0432",
    unofficialStore1: "\u041d\u0435\u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0433\u0430\u0437\u0438\u043d 1",
    unofficialStore2: "\u041d\u0435\u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0433\u0430\u0437\u0438\u043d 2",
    unofficialStore3: "\u041d\u0435\u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0439 \u043c\u0430\u0433\u0430\u0437\u0438\u043d 3",
    paymentTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a payment FAQ",
    paymentFaq1Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a FAQ 1",
    paymentFaq1Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 FAQ 1",
    paymentFaq2Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a FAQ 2",
    paymentFaq2Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 FAQ 2",
    paymentFaq3Title: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a FAQ 3",
    paymentFaq3Text: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 FAQ 3",
    supportImageUrl: "URL \u0438\u0437\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u044f support",
    homeSection: "\u041a\u043e\u043d\u0442\u0435\u043d\u0442 homepage",
    supportSection: "\u041a\u043e\u043d\u0442\u0435\u043d\u0442 support-\u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b",
    requestSection: "\u041a\u043e\u043d\u0442\u0435\u043d\u0442 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
    requestTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
    requestDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u044b \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
    requestTrustTitle: "\u0417\u0430\u0433\u043e\u043b\u043e\u0432\u043e\u043a \u0431\u043b\u043e\u043a\u0430 \u0434\u043e\u0432\u0435\u0440\u0438\u044f \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
    requestTrustDescription: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u0431\u043b\u043e\u043a\u0430 \u0434\u043e\u0432\u0435\u0440\u0438\u044f \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
  },
  adminDetail: {
    submittedWithItems: "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d {date} • {count} \u043f\u043e\u0437\u0438\u0446\u0438\u0439",
    backToQueue: "\u041d\u0430\u0437\u0430\u0434 \u043a \u043e\u0447\u0435\u0440\u0435\u0434\u0438",
    reviewBanner: "\u0414\u043b\u044f \u043d\u0435\u044f\u0441\u043d\u044b\u0445 \u0441\u0441\u044b\u043b\u043e\u043a, \u043e\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u044f live price \u0438\u043b\u0438 \u0440\u0438\u0441\u043a\u043e\u0432\u044b\u0445 \u0441\u0442\u0440\u0430\u043d\u0438\u0446 \u043d\u0443\u0436\u043d\u0430 \u0440\u0443\u0447\u043d\u0430\u044f \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0430.",
    customerInput: "\u0414\u0430\u043d\u043d\u044b\u0435 \u043a\u043b\u0438\u0435\u043d\u0442\u0430",
    itemNumber: "\u041f\u043e\u0437\u0438\u0446\u0438\u044f {count}",
    adminEstimation: "\u0420\u0430\u0441\u0447\u0435\u0442 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0430",
    quantity: "\u041a\u043e\u043b\u0438\u0447\u0435\u0441\u0442\u0432\u043e",
    size: "\u0420\u0430\u0437\u043c\u0435\u0440",
    color: "\u0426\u0432\u0435\u0442",
    status: "\u0421\u0442\u0430\u0442\u0443\u0441",
    note: "\u0417\u0430\u043c\u0435\u0442\u043a\u0430",
    notAvailable: "N/A",
    detectedSourcePrice: "\u041d\u0430\u0439\u0434\u0435\u043d\u043d\u0430\u044f / \u0438\u0441\u0445\u043e\u0434\u043d\u0430\u044f \u0446\u0435\u043d\u0430",
    estimatedWeight: "\u041f\u0440\u043e\u0433\u043d\u043e\u0437\u0438\u0440\u0443\u0435\u043c\u044b\u0439 \u0432\u0435\u0441 (\u0433)",
    currentTotal: "\u0422\u0435\u043a\u0443\u0449\u0430\u044f \u0441\u0443\u043c\u043c\u0430",
    adminInternalNote: "\u0412\u043d\u0443\u0442\u0440\u0435\u043d\u043d\u044f\u044f \u0437\u0430\u043c\u0435\u0442\u043a\u0430 \u0430\u0434\u043c\u0438\u043d\u0430",
    adminInternalPlaceholder: "\u0415\u0441\u0442\u044c \u043b\u0438 \u043f\u0440\u043e\u0431\u043b\u0435\u043c\u0430 \u0441 sourcing, caveat \u043f\u043e pricing \u0438\u043b\u0438 \u0437\u0430\u043c\u0435\u0442\u043a\u0430 \u0434\u043b\u044f \u043a\u043e\u043c\u0430\u043d\u0434\u044b?",
    saveEstimate: "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0440\u0430\u0441\u0447\u0435\u0442",
    moveTo: "\u041f\u0435\u0440\u0435\u0432\u0435\u0441\u0442\u0438 \u0432 {status}",
    customerProfile: "\u041f\u0440\u043e\u0444\u0438\u043b\u044c \u043a\u043b\u0438\u0435\u043d\u0442\u0430",
    conciergeCustomer: "\u041a\u043b\u0438\u0435\u043d\u0442 concierge",
    noEmailAvailable: "Email \u043e\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442",
    noContactDetails: "\u041d\u0435\u0442 \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u043d\u044b\u0445 \u0434\u0430\u043d\u043d\u044b\u0445",
    preferredContact: "\u041f\u0440\u0435\u0434\u043f\u043e\u0447\u0438\u0442\u0430\u0435\u043c\u044b\u0439 \u043a\u0430\u043d\u0430\u043b",
    pending: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442",
    defaultDeliveryAddress: "\u0410\u0434\u0440\u0435\u0441 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438 \u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e",
    estimateSummary: "\u0421\u0432\u043e\u0434\u043a\u0430 \u0440\u0430\u0441\u0447\u0435\u0442\u0430",
    batchTotal: "\u0421\u0443\u043c\u043c\u0430 \u043f\u0430\u0440\u0442\u0438\u0438",
    needsReview: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0438",
    deliveryWindow: "\u041e\u043a\u043d\u043e \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438",
    finishAnalysisFirst: "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0430\u043d\u0430\u043b\u0438\u0437",
    finalizeNotify: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044c \u0438 \u0443\u0432\u0435\u0434\u043e\u043c\u0438\u0442\u044c \u043a\u043b\u0438\u0435\u043d\u0442\u0430",
    orderOperations: "\u041e\u043f\u0435\u0440\u0430\u0446\u0438\u0438 \u043f\u043e \u0437\u0430\u043a\u0430\u0437\u0443",
    openCustomerOrder: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0437\u0430\u043a\u0430\u0437 \u043a\u043b\u0438\u0435\u043d\u0442\u0430",
    reference: "Reference",
    total: "\u0418\u0442\u043e\u0433\u043e",
    latestPayment: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u043f\u043b\u0430\u0442\u0435\u0436",
    notStarted: "\u0415\u0449\u0435 \u043d\u0435 \u043d\u0430\u0447\u0430\u0442\u043e",
    paidAt: "Paid at",
    orderCreationHint: "\u0417\u0430\u043f\u0438\u0441\u044c \u0437\u0430\u043a\u0430\u0437\u0430 \u0441\u043e\u0437\u0434\u0430\u0441\u0442\u0441\u044f \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438, \u043a\u043e\u0433\u0434\u0430 \u0432\u044b \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0437\u0430\u043f\u0440\u043e\u0441 \u0434\u043b\u044f \u043a\u043b\u0438\u0435\u043d\u0442\u0430.",
    timelineMessages: "\u0422\u0430\u0439\u043c\u043b\u0430\u0439\u043d / \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u044f",
    noMessagesYet: "\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0439.",
    messagePlaceholder: "\u041d\u0430\u043f\u0438\u0448\u0438\u0442\u0435 update, sourcing note \u0438\u043b\u0438 customer-facing reply...",
    sendUpdate: "Send update",
    notificationQueue: "Notification queue",
    sendAllPending: "Send all pending notifications",
    noNotifications: "\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 queued notification events.",
    queued: "Queued",
    sent: "Sent",
    failed: "Failed",
    retrySend: "Retry send",
    sendNow: "Send now",
    failureReason: "Failure reason",
    markFailed: "Mark failed",
    phoneCall: "Phone Call",
  },
  requestPage: {
    title: "\u041d\u043e\u0432\u044b\u0439 \u0437\u0430\u043f\u0440\u043e\u0441",
    description: "\u0412\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0438 \u043d\u0430 \u0442\u043e\u0432\u0430\u0440\u044b \u043d\u0438\u0436\u0435. \u041d\u0430\u0448\u0430 \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442 \u0438\u0445 \u0438 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0438\u0442\u043e\u0433\u043e\u0432\u0443\u044e \u0441\u0442\u043e\u0438\u043c\u043e\u0441\u0442\u044c.",
    trustTitle: "\u0420\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u044f \u043f\u043e \u0441\u0441\u044b\u043b\u043a\u0430\u043c",
    trustDescription:
      "\u041f\u043e \u0432\u043e\u0437\u043c\u043e\u0436\u043d\u043e\u0441\u0442\u0438 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0439\u0442\u0435 \u043e\u0444\u0438\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u044b \u0438\u043b\u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043d\u044b\u0445 \u0440\u0438\u0442\u0435\u0439\u043b\u0435\u0440\u043e\u0432. \u041d\u0435\u044f\u0441\u043d\u044b\u0435 \u0441\u0441\u044b\u043b\u043a\u0438 \u0431\u0443\u0434\u0443\u0442 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u044b \u043d\u0430 \u0440\u0443\u0447\u043d\u0443\u044e \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0443.",
  },
  requestForm: {
    item: "\u0422\u043e\u0432\u0430\u0440",
    remove: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c",
    productLink: "\u0421\u0441\u044b\u043b\u043a\u0430 \u043d\u0430 \u0442\u043e\u0432\u0430\u0440 *",
    productName: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u0442\u043e\u0432\u0430\u0440\u0430",
    store: "\u041c\u0430\u0433\u0430\u0437\u0438\u043d",
    category: "\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f",
    quantity: "\u041a\u043e\u043b\u0438\u0447\u0435\u0441\u0442\u0432\u043e",
    size: "\u0420\u0430\u0437\u043c\u0435\u0440",
    color: "\u0426\u0432\u0435\u0442 / \u043e\u0442\u0442\u0435\u043d\u043e\u043a",
    itemNote: "\u0417\u0430\u043c\u0435\u0442\u043a\u0430 \u043a \u0442\u043e\u0432\u0430\u0440\u0443",
    addAnother: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0435\u0449\u0435 \u0442\u043e\u0432\u0430\u0440",
    generalNote: "\u041e\u0431\u0449\u0430\u044f \u0437\u0430\u043c\u0435\u0442\u043a\u0430 \u043a \u0437\u0430\u043f\u0440\u043e\u0441\u0443",
    generalNotePlaceholder: "\u0415\u0441\u0442\u044c \u043b\u0438 \u043f\u043e\u0436\u0435\u043b\u0430\u043d\u0438\u044f \u043f\u043e \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0435 \u0438\u043b\u0438 \u0432\u043e\u043f\u0440\u043e\u0441\u044b \u043a \u043d\u0430\u0448\u0435\u0439 \u043a\u043e\u043c\u0430\u043d\u0434\u0435?",
    itemNotePlaceholder: "\u0415\u0441\u0442\u044c \u043b\u0438 \u0441\u043f\u0435\u0446\u0438\u0444\u0438\u0447\u043d\u044b\u0435 \u043f\u043e\u0436\u0435\u043b\u0430\u043d\u0438\u044f \u043f\u043e \u044d\u0442\u043e\u043c\u0443 \u0442\u043e\u0432\u0430\u0440\u0443?",
    storePlaceholder: "Nike, Sephora, Zara...",
    colorPlaceholder: "Navy, Hope...",
    sizePlaceholder: "M, 38",
    submitting: "\u041e\u0442\u043f\u0440\u0430\u0432\u043a\u0430...",
    submit: "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u043d\u0430 \u0430\u043d\u0430\u043b\u0438\u0437",
    fallbackError: "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441. \u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437.",
    batchId: "Batch ID",
    items: "\u0422\u043e\u0432\u0430\u0440\u044b",
    grandTotal: "\u0418\u0442\u043e\u0433\u043e",
    estimatedNow: "\u0423\u0436\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043d\u043e",
    stillChecking: "\u0415\u0449\u0435 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442\u0441\u044f",
    needsReview: "\u041d\u0443\u0436\u0435\u043d review",
    sentToChat: "\u041f\u0435\u0440\u0435\u0434\u0430\u043d\u043e \u0432 \u0447\u0430\u0442",
    pending: "\u0412 \u043e\u0436\u0438\u0434\u0430\u043d\u0438\u0438",
    openStatus: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0441\u0442\u0430\u0442\u0443\u0441 \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
    openDashboard: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0430\u043d\u0435\u043b\u044c",
  },
  requestFeedback: {
    pendingMessage: "\u041c\u044b \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u043b\u0438 \u0432\u0430\u0448 \u0437\u0430\u043f\u0440\u043e\u0441 \u0438 \u0435\u0449\u0435 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c \u0447\u0430\u0441\u0442\u044c \u0434\u0430\u043d\u043d\u044b\u0445 \u043f\u043e \u0442\u043e\u0432\u0430\u0440\u0430\u043c.",
    completedMessage: "\u0412\u0430\u0448 batch \u0433\u043e\u0442\u043e\u0432 \u043a \u0434\u0430\u043b\u044c\u043d\u0435\u0439\u0448\u0435\u043c\u0443 review.",
    partialMessage: "\u041d\u0435\u043a\u043e\u0442\u043e\u0440\u044b\u043c \u0442\u043e\u0432\u0430\u0440\u0430\u043c \u043d\u0443\u0436\u043d\u0430 \u0440\u0443\u0447\u043d\u0430\u044f \u043f\u0440\u043e\u0432\u0435\u0440\u043a\u0430, \u043f\u0440\u0435\u0436\u0434\u0435 \u0447\u0435\u043c \u043c\u044b \u043f\u043e\u043a\u0430\u0436\u0435\u043c \u0444\u0438\u043d\u0430\u043b\u044c\u043d\u0443\u044e \u0438\u0442\u043e\u0433\u043e\u0432\u0443\u044e \u0441\u0443\u043c\u043c\u0443.",
    pendingGrandTotal: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f",
  },
  requestError: {
    eyebrow: "\u0412\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 \u0437\u0430\u043f\u0440\u043e\u0441\u0430",
    title: "\u041f\u0435\u0440\u0435\u0434 \u043f\u043e\u043b\u043d\u043e\u0439 \u0437\u0430\u0433\u0440\u0443\u0437\u043a\u043e\u0439 \u0444\u043e\u0440\u043c\u044b \u0432\u043e\u0437\u043d\u0438\u043a\u043b\u0430 \u043d\u0435\u0431\u043e\u043b\u044c\u0448\u0430\u044f \u043e\u0448\u0438\u0431\u043a\u0430.",
    description:
      "\u0425\u043e\u0440\u043e\u0448\u0430\u044f \u043d\u043e\u0432\u043e\u0441\u0442\u044c \u2014 \u043e\u0441\u0442\u0430\u043b\u044c\u043d\u0430\u044f \u0447\u0430\u0441\u0442\u044c \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u044f \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430. \u0412\u044b \u043c\u043e\u0436\u0435\u0442\u0435 \u0441\u0440\u0430\u0437\u0443 \u043f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u044c \u043f\u043e\u043f\u044b\u0442\u043a\u0443 \u0438\u043b\u0438 \u043f\u0435\u0440\u0435\u0439\u0442\u0438 \u043d\u0430 \u0431\u043e\u043b\u0435\u0435 \u0431\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u0443\u044e \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443, \u043f\u043e\u043a\u0430 \u043c\u044b \u0443\u043b\u0443\u0447\u0448\u0430\u0435\u043c \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u043a\u0443 \u043e\u0448\u0438\u0431\u043e\u043a.",
    whatHappened: "\u0427\u0442\u043e \u043f\u0440\u043e\u0438\u0437\u043e\u0448\u043b\u043e",
    errorDigest: "\u041a\u043e\u0434 \u043e\u0448\u0438\u0431\u043a\u0438",
    tryAgain: "\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u044c",
    recoveryNotes: "\u041f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0438 \u043f\u043e \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044e",
    notes: [
      "\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437. \u0412\u043e \u0432\u0440\u0435\u043c\u044f \u043b\u043e\u043a\u0430\u043b\u044c\u043d\u043e\u0439 \u0440\u0430\u0437\u0440\u0430\u0431\u043e\u0442\u043a\u0438 \u043c\u043d\u043e\u0433\u0438\u0435 \u043e\u0448\u0438\u0431\u043a\u0438 \u0431\u044b\u0432\u0430\u044e\u0442 \u0432\u0440\u0435\u043c\u0435\u043d\u043d\u044b\u043c\u0438.",
      "\u0415\u0441\u043b\u0438 \u043f\u0440\u043e\u0431\u043b\u0435\u043c\u0430 \u043f\u043e\u0432\u0442\u043e\u0440\u044f\u0435\u0442\u0441\u044f, \u043e\u0434\u0438\u043d \u0440\u0430\u0437 \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443 \u0438 \u043e\u0441\u0442\u0430\u0432\u0430\u0439\u0442\u0435\u0441\u044c \u043d\u0430 \u044d\u0442\u043e\u043c \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u0435.",
      "\u0412\u044b \u0442\u0430\u043a\u0436\u0435 \u043c\u043e\u0436\u0435\u0442\u0435 \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043e\u0447\u0435\u0440\u0435\u0434\u044c \u0430\u0434\u043c\u0438\u043d\u0430, \u043f\u043e\u043a\u0430 \u043c\u044b \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c \u0444\u043e\u0440\u043c\u0443 \u0437\u0430\u043f\u0440\u043e\u0441\u0430.",
    ],
  },
  customerRequestDetail: {
    orderInFulfilment: "\u0417\u0430\u043a\u0430\u0437 \u0432 \u0438\u0441\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0438",
    orderInFulfilmentDescription: "\u041c\u044b \u043f\u043e\u043b\u0443\u0447\u0438\u043b\u0438 \u0432\u0430\u0448\u0443 \u043e\u043f\u043b\u0430\u0442\u0443, \u0438 \u0437\u0430\u043a\u0430\u0437 \u043f\u0435\u0440\u0435\u0448\u0451\u043b \u0432 \u044d\u0442\u0430\u043f \u0432\u044b\u043a\u0443\u043f\u0430 \u0438\u043b\u0438 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438.",
    fulfilmentActive: "\u0417\u0430\u043a\u0430\u0437 \u0430\u043a\u0442\u0438\u0432\u0435\u043d",
    estimateReady: "Estimate ready",
    estimateReadyDescription: "\u041c\u044b \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043b\u0438 estimate, \u0438 \u0432\u0430\u0448 request \u0433\u043e\u0442\u043e\u0432 \u043a \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044e.",
    awaitingPayment: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442 \u043e\u043f\u043b\u0430\u0442\u0443",
    awaitingPaymentDescription: "\u0412\u0430\u0448 request \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043d. \u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u043e\u043f\u043b\u0430\u0442\u0443, \u0447\u0442\u043e\u0431\u044b \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438 \u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u0432\u044b\u043a\u0443\u043f \u0438 \u043b\u043e\u0433\u0438\u0441\u0442\u0438\u043a\u0443.",
    paymentRequired: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044f \u043e\u043f\u043b\u0430\u0442\u0430",
    underReview: "\u041d\u0430 review",
    underReviewDescription: "\u041d\u0430\u0448\u0430 \u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u0442 items \u0438 store details \u043f\u0435\u0440\u0435\u0434 final estimate.",
    requestReceived: "Request received",
    requestReceivedDescription: "\u041c\u044b \u0430\u043d\u0430\u043b\u0438\u0437\u0438\u0440\u0443\u0435\u043c \u0432\u0430\u0448\u0438 \u0441\u0441\u044b\u043b\u043a\u0438, \u0447\u0442\u043e\u0431\u044b \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044c \u0438\u0442\u043e\u0433\u043e\u0432\u0443\u044e \u0441\u0443\u043c\u043c\u0443.",
    pendingEstimate: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442 estimate",
    estimateTimingNote: "\u041e\u0431\u044b\u0447\u043d\u043e \u044d\u0442\u043e \u0437\u0430\u043d\u0438\u043c\u0430\u0435\u0442 15-30 \u043c\u0438\u043d\u0443\u0442 \u0432 \u0440\u0430\u0431\u043e\u0447\u0435\u0435 \u0432\u0440\u0435\u043c\u044f. \u041c\u044b \u0441\u043e\u043e\u0431\u0449\u0438\u043c \u0432\u0430\u043c, \u043a\u043e\u0433\u0434\u0430 estimate \u0431\u0443\u0434\u0435\u0442 \u0433\u043e\u0442\u043e\u0432.",
    conciergeProgressNote: "\u041d\u0430\u0448\u0430 concierge-\u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u0431\u0443\u0434\u0435\u0442 \u0434\u0435\u0440\u0436\u0430\u0442\u044c \u0432\u0430\u0441 \u0432 \u043a\u0443\u0440\u0441\u0435 \u043f\u043e \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u043c \u044d\u0442\u0430\u043f\u0430\u043c.",
    store: "Store",
    qty: "Qty",
    summary: "\u0421\u0432\u043e\u0434\u043a\u0430",
    needsReview: "Needs review",
    currentStatus: "\u0422\u0435\u043a\u0443\u0449\u0438\u0439 status",
    payNow: "Pay now",
    paymentStatus: "Payment status",
    order: "Order",
    orderStatus: "Order status",
    latestPayment: "Latest payment",
    paidAt: "Paid at",
    messagesUpdates: "Messages & updates",
    noMessagesYet: "\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0439. \u041d\u0438\u0436\u0435 \u0432\u044b \u043c\u043e\u0436\u0435\u0442\u0435 \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0443\u0442\u043e\u0447\u043d\u0435\u043d\u0438\u0435 \u0438\u043b\u0438 \u0432\u043e\u043f\u0440\u043e\u0441 concierge-\u043a\u043e\u043c\u0430\u043d\u0434\u0435.",
    messagePlaceholder: "\u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u0432\u043e\u043f\u0440\u043e\u0441, \u043e\u0442\u043f\u0440\u0430\u0432\u044c\u0442\u0435 official store link \u0438\u043b\u0438 \u0443\u0442\u043e\u0447\u043d\u0438\u0442\u0435 item details...",
    sendMessage: "Send message",
    needHelp: "Need help?",
    needHelpDescription: "\u041d\u0430\u0448\u0430 concierge-\u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u0433\u043e\u0442\u043e\u0432\u0430 \u043e\u0442\u0432\u0435\u0442\u0438\u0442\u044c \u043d\u0430 \u0432\u0430\u0448\u0438 \u0432\u043e\u043f\u0440\u043e\u0441\u044b \u043f\u043e request.",
  },
  orderDetail: {
    title: "Order detail",
    orderLinked: "Order {reference} \u0441\u0432\u044f\u0437\u0430\u043d \u0441 batch #{batchId}.",
    batchDossier: "Final order dossier \u0434\u043b\u044f batch #{batchId}.",
    paymentRequired: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044f \u043e\u043f\u043b\u0430\u0442\u0430",
    paymentRequiredDescription: "\u0412\u0430\u0448 order \u0433\u043e\u0442\u043e\u0432 \u043a \u043e\u043f\u043b\u0430\u0442\u0435. \u041f\u043e\u0441\u043b\u0435 checkout status \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u0441\u044f \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438.",
    payNow: "Pay now",
    created: "\u0421\u043e\u0437\u0434\u0430\u043d",
    reference: "Reference",
    latestPayment: "Latest payment",
    provider: "Provider",
    amount: "Amount",
    paidAt: "Paid at",
    purchasedItems: "Purchased items",
    orderTimeline: "Order timeline",
    timelineEmpty: "Order events \u043f\u043e\u044f\u0432\u044f\u0442\u0441\u044f \u0437\u0434\u0435\u0441\u044c, \u043a\u043e\u0433\u0434\u0430 concierge-\u043a\u043e\u043c\u0430\u043d\u0434\u0430 \u043d\u0430\u0447\u043d\u0451\u0442 operational updates.",
    qty: "Qty",
  },
  checkout: {
    title: "Checkout",
    description: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u043e\u043f\u043b\u0430\u0442\u0443 \u0434\u043b\u044f order {reference}. \u041f\u043e\u0441\u043b\u0435 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f provider'\u043e\u043c status order'\u0430 \u043e\u0431\u043d\u043e\u0432\u0438\u0442\u0441\u044f \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438.",
    provider: "Provider",
    amount: "Amount",
    status: "Status",
    sessionTitle: "Payment session",
    created: "Created",
    expires: "Expires",
    sandboxNote: "\u0412 \u044d\u0442\u043e\u043c environment \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u0442\u0441\u044f sandbox payment provider. Flow order/payment \u043f\u043e\u043b\u043d\u043e\u0441\u0442\u044c\u044e \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0437\u0438\u0440\u043e\u0432\u0430\u043d \u043f\u043e\u0441\u043b\u0435 provider confirmation, \u0430 \u044d\u0442\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u0432\u0440\u0435\u043c\u0435\u043d\u043d\u043e \u0437\u0430\u043c\u0435\u043d\u044f\u0435\u0442 real hosted checkout.",
    paidMessage: "\u041e\u043f\u043b\u0430\u0442\u0430 \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u0435\u0441\u043a\u0438 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0430 {date}.",
    currentSession: "\u044d\u0442\u043e\u0439 checkout-\u0441\u0435\u0441\u0441\u0438\u0438",
    closedMessage: "Sandbox checkout \u0442\u0435\u043f\u0435\u0440\u044c \u043e\u0442\u043c\u0435\u0447\u0435\u043d \u043a\u0430\u043a {status}.",
    payNow: "\u041e\u043f\u043b\u0430\u0442\u0438\u0442\u044c {amount}",
    simulateFailed: "Simulate failed",
    simulateExpired: "Simulate expired",
    simulateCanceled: "Simulate canceled",
  },
  statuses: {
    pendingConfirmation: "\u041e\u0436\u0438\u0434\u0430\u0435\u0442 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043d\u0438\u044f",
    notDetected: "\u041d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e",
  },
  actions: {
    signOut: "\u0412\u044b\u0439\u0442\u0438",
    signingOut: "\u0412\u044b\u0445\u043e\u0434...",
  },
};

const uz: TranslationDictionary = {
  languageSwitcher: {
    label: "Til",
    hint: "Sayt tilini tanlang",
  },
  brand: {
    name: "Atelier Eight",
    adminName: "Atelier Admin",
    tagline: "Uzbekiston uchun premium xalqaro shopping concierge xizmati.",
  },
  nav: {
    home: "Bosh sahifa",
    service: "Xizmat haqida",
    howItWorks: "Qanday ishlaydi",
    trust: "Nega bizga ishonishadi",
    support: "Yordam",
    signIn: "Kirish",
    newRequest: "Yangi sorov",
    dashboard: "Panel",
    profile: "Profil",
    requestQueue: "Sorovlar navbati",
    userRoles: "Foydalanuvchi rollari",
    pricingRules: "Narxlar va qoidalar",
    contentStudio: "Content boshqaruvi",
    exitAdmin: "Admin paneldan chiqish",
    adminQueue: "Admin navbatini ochish",
    backToHome: "Bosh sahifaga qaytish",
    account: "Hisob",
    legal: "Huquqiy",
    createAccount: "Hisob yaratish",
    terms: "Xizmat shartlari",
    privacy: "Maxfiylik siyosati",
    shippingGuide: "Yetkazib berish qollanmasi",
  },
  home: {
    heroTitle: "AQSh va Yevropadan premium shopping, eshigingizgacha yetkazib beriladi.",
    heroDescription:
      "Atelier Eight sizning shaxsiy shopping concierge xizmatingiz. Rasmiy AQSh yoki Yevropa dokoni havolasini yuboring, qolgan xarid, cargo va yetkazib berishni biz boshqaramiz.",
    primaryCta: "Sorovni boshlash",
    secondaryCta: "Qanday ishlaydi",
    processTitle: "Atelier jarayoni",
    processDescription: "Siz xohlagan mahsulotni olish uchun tortta oddiy qadam.",
    processSteps: [
      { title: "Havolani yuboring", text: "Ishonchli dokondan mahsulot sahifasini yuboring." },
      { title: "Biz tasdiqlaymiz", text: "Jamoamiz mahsulotni tekshiradi va yakuniy summani tayyorlaydi." },
      { title: "Biz xarid qilamiz", text: "Tasdiqdan keyin xarid va logistika bizning zimmamizda boladi." },
      { title: "Yetkazib berish", text: "Buyurtmani Ozbekistonga yetib kelguncha kuzatib boring." },
    ],
    trustTitle: "Nega Atelier Eight?",
    trustDescription:
      "Biz service-first kompaniyamiz. Siz noma'lum marketplace'dan xarid qilmayapsiz, balki buyurtmangizni boshqaradigan jamoa bilan ishlayapsiz.",
    trustCards: [
      { title: "Shaffof narx", text: "Tolovdan oldin taxminiy yakuniy summani korsatamiz." },
      { title: "Original mahsulot", text: "Rasmiy dokonlar va tekshirilgan retailerlarni afzal koramiz." },
      { title: "Insoniy yordam", text: "Concierge jamoamiz butun jarayon davomida siz bilan qoladi." },
    ],
  },
  auth: {
    signInTitle: "Qaytganingiz bilan",
    signUpTitle: "Hisob yarating",
    signInDescription: "Sorovlarni boshqarish, yangilanishlarni kuzatish va concierge xabarlarini korish uchun tizimga kiring.",
    signUpDescription: "Mahsulot sorash va yetkazib berishni boshqarish uchun Atelier Eight hisobini oching.",
    firstName: "Ism",
    lastName: "Familiya",
    email: "Email manzil",
    phone: "Telefon raqam",
    password: "Parol",
    confirmPassword: "Parolni tasdiqlang",
    passwordsDoNotMatch: "Parollar mos kelmadi.",
    authFailed: "Hozircha autentifikatsiyani yakunlab bolmadi.",
    serverRetry: "Serverga ulanib bolmadi. Qayta urinib koring.",
    signingIn: "Kirilmoqda...",
    creatingAccount: "Hisob yaratilmoqda...",
    signIn: "Kirish",
    createAccount: "Hisob yaratish",
    noAccountYet: "Hali hisob yoqmi?",
    alreadyHaveAccount: "Allaqachon hisobingiz bormi?",
    createOne: "Yaratish",
  },
  support: {
    title: "Qanday yordam bera olamiz?",
    description: "Bizning concierge jamoamiz xalqaro shopping jarayonining har bir bosqichida yordam beradi.",
    chatTitle: "Concierge bilan chat",
    chatDescription: "Telegram yoki WhatsApp orqali ish vaqtida yordam oling.",
    telegram: "Telegram",
    whatsapp: "WhatsApp",
    callTitle: "Qollab-quvvatlashga qongiroq",
    callDescription: "Tolov yoki yetkazib berish bo'yicha shoshilinch savollar uchun agent bilan boglaning.",
    officeLabel: "Toshkent ofisi",
    linksTitle: "Mahsulot havolasini qanday yuborish kerak",
    linksDescription: "Tezroq va aniqroq estimate olish uchun rasmiy brand store yoki tekshirilgan yirik retailer havolalarini yuboring.",
    officialStoresTitle: "Rasmiy dokonlar",
    unofficialStoresTitle: "Norasmiy / marketplaces",
    officialStores: ["zara.com/us", "ralphlauren.com", "sephora.com", "net-a-porter.com"],
    unofficialStores: ["ebay.com", "Tasodifiy Instagram dokonlari", "Tekshirilmagan resellerlar"],
    paymentTitle: "Tolov va jarayon",
    paymentFaqs: [
      {
        title: "Qachon tolayman?",
        text: "Jamoamiz havolalarni korib chiqib, mavjudlikni tasdiqlab va UZSdagi final summani hisoblagandan keyingina tolov qilasiz.",
      },
      {
        title: "Final summa nimalarni oz ichiga oladi?",
        text: "Mahsulot narxi, dokon yetkazib berishi yoki soligi, xalqaro cargo va Atelier Eight service fee.",
      },
      {
        title: "Yetkazib berish qancha vaqt oladi?",
        text: "AQShdan buyurtmalar odatda xorijdagi skladimizga kelgandan keyin 10-14 ish kunida, Yevropadan esa 7-10 kun ichida yetib keladi.",
      },
    ],
  },
  dashboard: {
    welcomeBack: "Qaytganingiz bilan",
    overview: "Bu yerda songgi sorovlaringiz va concierge buyurtmalaringiz korinadi.",
    activeOrders: "Faol buyurtmalar",
    currentlyInProgress: "Hozir jarayonda",
    pendingEstimates: "Kutilayotgan estimatelar",
    awaitingConfirmation: "Tasdiq kutilmoqda",
    profileDetails: "Profil malumotlari",
    preferredLanguage: "Afzal til",
    manageProfile: "Profilni boshqarish",
    activeRequestsOrders: "Faol sorovlar va buyurtmalar",
    noRequests: "Hali sorov yoq. Birinchi concierge buyurtmangizni yarating.",
    submitted: "Yuborilgan",
    viewStatus: "Holatni korish",
    orders: "Buyurtmalar",
    noOrders: "Tasdiqlangan buyurtmalar sorovlaringiz keyingi bosqichga otgach shu yerda korinadi.",
    created: "Yaratilgan",
    viewOrder: "Buyurtmani korish",
    noContact: "Hali aloqa malumotlari yoq",
  },
  profile: {
    title: "Profil sozlamalari",
    description: "Shaxsiy malumotlar va aloqa afzalliklarini boshqaring.",
    security: "Xavfsizlik",
    personalDetails: "Shaxsiy malumotlar",
    contactPreferences: "Aloqa va afzalliklar",
    firstName: "Ism",
    lastName: "Familiya",
    emailAddress: "Email manzil",
    phoneNumber: "Telefon raqam",
    preferredLanguage: "Afzal til",
    telegramUsername: "Telegram username",
    preferredContactMethod: "Afzal aloqa usuli",
    whatsappNumber: "WhatsApp raqam",
    deliveryAddress: "Yetkazib berish manzili",
    recipientName: "Qabul qiluvchi ismi",
    deliveryPhone: "Yetkazib berish telefoni",
    country: "Mamlakat",
    streetAddress: "Kocha manzili",
    addressLine2: "Manzil qatori 2",
    city: "Shahar",
    region: "Viloyat",
    postalCode: "Pochta kodi",
    saveChanges: "Ozgarishlarni saqlash",
    saving: "Saqlanmoqda...",
    profileSaveError: "Hozir profilingizni saqlab bolmadi.",
    profileSaveSuccess: "Profil muvaffaqiyatli yangilandi.",
    passwordCurrent: "Joriy parol",
    passwordNew: "Yangi parol",
    passwordConfirmNew: "Yangi parolni tasdiqlang",
    updatePassword: "Parolni yangilash",
    updatingPassword: "Yangilanmoqda...",
    passwordSaveError: "Hozir parolni yangilab bolmadi.",
    passwordSaveSuccess: "Parol muvaffaqiyatli yangilandi.",
  },
  adminQueue: {
    title: "Sorovlar navbati",
    description: "Kelgan mijoz sorovlari va estimatelarni boshqaring.",
    searchPlaceholder: "Batch, mahsulot yoki dokon boyicha qidiring...",
    allStatuses: "Barcha statuslar",
    apply: "Qollash",
    reset: "Tozalash",
    needsReview: "Tekshiruv kerak",
    pendingEstimate: "Hisob-kitob kutilmoqda",
    chatNeeded: "Chat kerak",
    matchingRequests: "Mos sorovlar",
    showingFiltered: "{total} sorovdan {filtered} tasi korsatilmoqda",
    showingAll: "Barcha {total} sorov korsatilmoqda",
    batchSummary: "Batch ID / Qisqacha",
    items: "Mahsulotlar",
    status: "Status",
    submitted: "Yuborilgan",
    action: "Amal",
    review: "Korib chiqish",
    noMatches: "Mos sorov topilmadi. Boshqa qidiruv sinab koring yoki filtrlarni tozalang.",
    itemsLabel: "ta mahsulot",
    requireReview: "ta tekshiruv talab qiladi",
    knownStorePending: "Dokon hali aniqlanmoqda",
    paymentPrefix: "Tolov",
  },
  adminUsers: {
    title: "Foydalanuvchi rollari",
    description: "Customer foydalanuvchilarni admin qiling yoki adminlarni qayta mijoz roliga otkazing.",
    searchPlaceholder: "Email, ism yoki telefon boyicha qidiring...",
    search: "Qidirish",
    reset: "Tozalash",
    totalUsers: "Jami foydalanuvchilar",
    admins: "Adminlar",
    customers: "Mijozlar",
    matches: "Moslar",
    showingMatched: "{count} ta mos foydalanuvchi korsatilmoqda",
    showingAll: "Barcha {count} foydalanuvchi korsatilmoqda",
    user: "Foydalanuvchi",
    contact: "Aloqa",
    role: "Rol",
    created: "Yaratilgan",
    action: "Amal",
    unnamedUser: "Nomsiz foydalanuvchi",
    noEmail: "Email yoq",
    noPhone: "Telefon yoq",
    language: "Til",
    makeAdmin: "Admin qilish",
    makeCustomer: "Mijoz qilish",
    noUsers: "Bu qidiruv boyicha foydalanuvchi topilmadi.",
  },
  adminPricing: {
    title: "Narxlar va qoidalar",
    description: "Concierge jamoasi uchun kategoriya defaultlari, cargo stavkalari va service marginlarni boshqaring.",
    backToQueue: "Navbatga qaytish",
    activeCategories: "Faol kategoriyalar",
    avgCargo: "Ortacha cargo / kg",
    avgServiceFee: "Ortacha service fee",
    trackedDomains: "Kuzatilayotgan domenlar",
    activeCategoriesHelp: "Pricing engine ichida saqlangan kategoriya defaultlari.",
    avgCargoHelp: "Hozirgi kategoriya qoidalari boyicha ortacha cargo narxi.",
    avgServiceFeeHelp: "Automated estimate uchun asosiy service margin.",
    trackedDomainsHelp: "Estimate engine uchun trust qoidasi saqlangan hostnamelar.",
    categoryDefaults: "Kategoriya defaultlari",
    weight: "Vazn (g)",
    cargoPerKg: "Cargo / kg",
    servicePercent: "Service %",
    riskPercent: "Risk %",
    minDays: "Min kun",
    maxDays: "Max kun",
    save: "Saqlash",
    domainRulesTitle: "Store domain trust qoidalari",
    domainRulesDescription: "Qaysi hostnamelar trusted store, marketplace yoki faqat tekshiruv uchun manba sifatida ishlashini boshqaring.",
    reviewOnlyActive: "Hozir {count} ta faqat tekshiruv uchun domen faol",
    hostname: "Hostname",
    trustLevel: "Ishonch darajasi",
    teamNote: "Jamoa izohi",
    active: "Faol",
    trusted: "Ishonchli",
    marketplace: "Marketplace",
    reviewOnly: "Faqat review",
    sourceHint: "Ops jamoasi bu manba bilan qanday ishlashi kerak?",
    newHostname: "Yangi hostname",
    optionalNote: "Ops uchun ixtiyoriy izoh",
    addRule: "Qoida qoshing",
    quoteRules: "Kotirovka qoidalari",
    operationalNotes: "Operatsion izohlar",
    quoteRuleItems: [
      "Rasmiy store havolalari eng tez pricing yolidan otishi kerak.",
      "Nomalum yoki faqat tekshiruv uchun domenlar review yoki chatga otishi kerak, auto-confirm emas.",
      "Birorta item ham clean estimate olmagan bolsa grand total yashirin turadi.",
    ],
    operationalNotesBody:
      "Bu yerda qilgan ozgarishlaringiz future automated estimate'larga tasir qiladi. Mavjud sorovlarda esa oldingi estimate snapshotlar saqlanadi, bu pricing va trust-rule ozgarishlarini audit qilishga yordam beradi.",
  },
  adminContent: {
    title: "Content boshqaruvi",
    description: "Homepage, support, footer, brand va contact contentlarini kodga tegmasdan boshqaring.",
    sharedSettings: "Umumiy sayt sozlamalari",
    sharedHelp: "Bu sozlamalar public sahifalardagi umumiy branding, footer linklar va support kontaktlariga ta'sir qiladi.",
    localizedSection: "Lokal content",
    saveSection: "Bolimni saqlash",
    localeLabel: "Til",
    brandName: "Brand nomi",
    adminBrandName: "Admin brand nomi",
    brandTagline: "Brand tagline",
    footerDescription: "Footer tavsifi",
    footerServiceTitle: "Footer service ustuni sarlavhasi",
    footerAccountTitle: "Footer account ustuni sarlavhasi",
    footerLegalTitle: "Footer legal ustuni sarlavhasi",
    logoImageUrl: "Logo image URL",
    supportPhone: "Support telefoni",
    telegramUrl: "Telegram URL",
    whatsappUrl: "WhatsApp URL",
    footerTermsUrl: "Footer Terms URL",
    footerPrivacyUrl: "Footer Privacy URL",
    footerShippingGuideUrl: "Footer Shipping Guide URL",
    heroTitle: "Hero sarlavhasi",
    heroDescription: "Hero tavsifi",
    primaryCtaLabel: "Primary CTA matni",
    secondaryCtaLabel: "Secondary CTA matni",
    heroImageUrl: "Hero image URL",
    processTitle: "Process sarlavhasi",
    processDescription: "Process tavsifi",
    processStep1Title: "Process 1 sarlavhasi",
    processStep1Text: "Process 1 tavsifi",
    processStep2Title: "Process 2 sarlavhasi",
    processStep2Text: "Process 2 tavsifi",
    processStep3Title: "Process 3 sarlavhasi",
    processStep3Text: "Process 3 tavsifi",
    processStep4Title: "Process 4 sarlavhasi",
    processStep4Text: "Process 4 tavsifi",
    trustTitle: "Trust sarlavhasi",
    trustDescription: "Trust tavsifi",
    trustCard1Title: "Trust kartasi 1 sarlavhasi",
    trustCard1Text: "Trust kartasi 1 tavsifi",
    trustCard2Title: "Trust kartasi 2 sarlavhasi",
    trustCard2Text: "Trust kartasi 2 tavsifi",
    trustCard3Title: "Trust kartasi 3 sarlavhasi",
    trustCard3Text: "Trust kartasi 3 tavsifi",
    supportTitle: "Support sarlavhasi",
    supportDescription: "Support tavsifi",
    chatTitle: "Chat kartasi sarlavhasi",
    chatDescription: "Chat kartasi tavsifi",
    callTitle: "Call kartasi sarlavhasi",
    callDescription: "Call kartasi tavsifi",
    officeLabel: "Office label",
    linksTitle: "Link guide sarlavhasi",
    linksDescription: "Link guide tavsifi",
    officialStoresTitle: "Rasmiy dokonlar bloki sarlavhasi",
    officialStore1: "Rasmiy dokon 1",
    officialStore2: "Rasmiy dokon 2",
    officialStore3: "Rasmiy dokon 3",
    officialStore4: "Rasmiy dokon 4",
    unofficialStoresTitle: "Norasmiy dokonlar bloki sarlavhasi",
    unofficialStore1: "Norasmiy dokon 1",
    unofficialStore2: "Norasmiy dokon 2",
    unofficialStore3: "Norasmiy dokon 3",
    paymentTitle: "Payment FAQ sarlavhasi",
    paymentFaq1Title: "FAQ 1 sarlavhasi",
    paymentFaq1Text: "FAQ 1 tavsifi",
    paymentFaq2Title: "FAQ 2 sarlavhasi",
    paymentFaq2Text: "FAQ 2 tavsifi",
    paymentFaq3Title: "FAQ 3 sarlavhasi",
    paymentFaq3Text: "FAQ 3 tavsifi",
    supportImageUrl: "Support image URL",
    homeSection: "Homepage contenti",
    supportSection: "Support sahifasi contenti",
    requestSection: "Request sahifasi contenti",
    requestTitle: "Request sahifasi sarlavhasi",
    requestDescription: "Request sahifasi tavsifi",
    requestTrustTitle: "Request trust blok sarlavhasi",
    requestTrustDescription: "Request trust blok tavsifi",
  },
  adminDetail: {
    submittedWithItems: "{date} da yuborilgan • {count} ta item",
    backToQueue: "Navbatga qaytish",
    reviewBanner: "Noaniq havolalar, live price topilmagan holatlar yoki riskli product page'lar uchun review kerak.",
    customerInput: "Mijoz kiritgan malumot",
    itemNumber: "Item {count}",
    adminEstimation: "Admin estimate",
    quantity: "Soni",
    size: "Olcham",
    color: "Rang",
    status: "Status",
    note: "Izoh",
    notAvailable: "Mavjud emas",
    detectedSourcePrice: "Aniqlangan / source price",
    estimatedWeight: "Taxminiy vazn (g)",
    currentTotal: "Joriy summa",
    adminInternalNote: "Admin ichki izohi",
    adminInternalPlaceholder: "Sourcing muammosi, pricing caveat yoki jamoa uchun izoh bormi?",
    saveEstimate: "Estimate saqlash",
    moveTo: "{status} ga otkazish",
    customerProfile: "Mijoz profili",
    conciergeCustomer: "Concierge mijoz",
    noEmailAvailable: "Email mavjud emas",
    noContactDetails: "Aloqa malumotlari yoq",
    preferredContact: "Afzal aloqa kanali",
    pending: "Kutilmoqda",
    defaultDeliveryAddress: "Asosiy yetkazib berish manzili",
    estimateSummary: "Estimate xulosasi",
    batchTotal: "Batch summasi",
    needsReview: "Review kerak",
    deliveryWindow: "Yetkazib berish oraligi",
    finishAnalysisFirst: "Avval analizni tugating",
    finalizeNotify: "Yakunlash va mijozga yuborish",
    orderOperations: "Order operatsiyalari",
    openCustomerOrder: "Customer orderni ochish",
    reference: "Reference",
    total: "Jami",
    latestPayment: "Oxirgi tolov",
    notStarted: "Hali boshlanmagan",
    paidAt: "Tolangan vaqti",
    orderCreationHint: "Mijoz uchun request final qilinganda order record avtomatik yaratiladi.",
    timelineMessages: "Timeline / xabarlar",
    noMessagesYet: "Hali xabarlar yoq.",
    messagePlaceholder: "Update, sourcing note yoki customerga yuboriladigan javob yozing...",
    sendUpdate: "Update yuborish",
    notificationQueue: "Notification navbati",
    sendAllPending: "Barcha pending notificationlarni yuborish",
    noNotifications: "Hali hech qanday notification event navbatga qoyilmagan.",
    queued: "Navbatga qoyilgan",
    sent: "Yuborilgan",
    failed: "Xato bolgan",
    retrySend: "Qayta yuborish",
    sendNow: "Hozir yuborish",
    failureReason: "Xato sababi",
    markFailed: "Xato deb belgilash",
    phoneCall: "Qongiroq",
  },
  requestPage: {
    title: "Yangi sorov",
    description: "Mahsulot havolalarini quyida qoldiring. Jamoamiz ularni korib chiqib, yakuniy qiymatni hisoblaydi.",
    trustTitle: "Ishonch boyicha tavsiya",
    trustDescription:
      "Imkon qadar rasmiy brand store yoki tekshirilgan retailer havolalaridan foydalaning. Noaniq havolalar jamoamiz tomonidan qolda tekshiriladi.",
  },
  requestForm: {
    item: "Mahsulot",
    remove: "Olib tashlash",
    productLink: "Mahsulot havolasi *",
    productName: "Mahsulot nomi",
    store: "Dokon",
    category: "Kategoriya",
    quantity: "Soni",
    size: "Olcham",
    color: "Rang / shade",
    itemNote: "Mahsulot izohi",
    addAnother: "Yana mahsulot qoshing",
    generalNote: "Umumiy sorov izohi",
    generalNotePlaceholder: "Yetkazib berish boyicha xohishlaringiz yoki jamoamizga savollaringiz bormi?",
    itemNotePlaceholder: "Bu mahsulot uchun maxsus korsatma bormi?",
    storePlaceholder: "Nike, Sephora, Zara...",
    colorPlaceholder: "Navy, Hope...",
    sizePlaceholder: "M, 38",
    submitting: "Yuborilmoqda...",
    submit: "Analiz uchun yuborish",
    fallbackError: "Sorovni yuborib bolmadi. Qayta urinib koring.",
    batchId: "Batch ID",
    items: "Mahsulotlar",
    grandTotal: "Umumiy summa",
    estimatedNow: "Hozir estimate qilingan",
    stillChecking: "Hali tekshirilmoqda",
    needsReview: "Review kerak",
    sentToChat: "Chatga yuborilgan",
    pending: "Kutilmoqda",
    openStatus: "Sorov holatini ochish",
    openDashboard: "Panelni ochish",
  },
  requestFeedback: {
    pendingMessage: "Sorovingiz saqlandi va bazi mahsulotlar hali tekshirilmoqda.",
    completedMessage: "Sourcing batchingiz review uchun tayyor.",
    partialMessage: "Bazi mahsulotlar boyicha final grand total korsatishdan oldin qolda tasdiq kerak.",
    pendingGrandTotal: "Tasdiq kutilmoqda",
  },
  requestError: {
    eyebrow: "Sorovni tiklash",
    title: "Forma toliq yuklanishidan oldin kichik muammo yuz berdi.",
    description:
      "Yaxshi tomoni, ilovaning qolgan qismi ishlayapti. Hozir qayta urinib korishingiz yoki xavfsizroq sahifaga otishingiz mumkin.",
    whatHappened: "Nima boldi",
    errorDigest: "Xatolik kodi",
    tryAgain: "Qayta urinish",
    recoveryNotes: "Tiklash eslatmalari",
    notes: [
      "Avval yana urinib koring. Local developmentdagi kop muammolar vaqtinchalik boladi.",
      "Muammo takrorlansa, sahifani bir marta yangilang va shu route'da qoling.",
      "Shu paytda admin navbatini ham ochib korishingiz mumkin.",
    ],
  },
  customerRequestDetail: {
    orderInFulfilment: "Buyurtma bajarilmoqda",
    orderInFulfilmentDescription: "Tolovingiz qabul qilindi va buyurtma xarid yoki yetkazib berish bosqichiga otdi.",
    fulfilmentActive: "Jarayon faol",
    estimateReady: "Estimate tayyor",
    estimateReadyDescription: "Estimate yakunlandi va sorovingiz tasdiq uchun tayyor.",
    awaitingPayment: "Tolov kutilmoqda",
    awaitingPaymentDescription: "Sorovingiz tasdiqlandi. Xarid va logistika avtomatik boshlanishi uchun tolovni yakunlang.",
    paymentRequired: "Tolov kerak",
    underReview: "Reviewda",
    underReviewDescription: "Jamoamiz final estimate oldidan itemlar va dokon malumotlarini tekshirmoqda.",
    requestReceived: "Sorov qabul qilindi",
    requestReceivedDescription: "Yakuniy summani hisoblash uchun havolalaringiz analiz qilinmoqda.",
    pendingEstimate: "Estimate kutilmoqda",
    estimateTimingNote: "Odatda bu ish vaqtida 15-30 daqiqa oladi. Estimate tayyor bolganda sizga xabar beramiz.",
    conciergeProgressNote: "Concierge jamoamiz buyurtmaning keyingi bosqichlari boyicha sizni xabardor qilib boradi.",
    store: "Dokon",
    qty: "Soni",
    summary: "Xulosa",
    needsReview: "Review kerak",
    currentStatus: "Joriy status",
    payNow: "Hozir tolash",
    paymentStatus: "Tolov holati",
    order: "Order",
    orderStatus: "Order holati",
    latestPayment: "Oxirgi tolov",
    paidAt: "Tolangan vaqt",
    messagesUpdates: "Xabarlar va yangilanishlar",
    noMessagesYet: "Hali xabarlar yoq. Pastda concierge jamoaga savol yoki aniqlik kiritish yozishingiz mumkin.",
    messagePlaceholder: "Savol bering, rasmiy store link yuboring yoki item tafsilotlarini aniqlashtiring...",
    sendMessage: "Xabar yuborish",
    needHelp: "Yordam kerakmi?",
    needHelpDescription: "Concierge jamoamiz sorovingiz boyicha barcha savollarga javob berishga tayyor.",
  },
  orderDetail: {
    title: "Order tafsilotlari",
    orderLinked: "{reference} orderi #{batchId} batchiga boglangan.",
    batchDossier: "#{batchId} batch uchun final order malumotlari.",
    paymentRequired: "Tolov kerak",
    paymentRequiredDescription: "Orderingiz tolov uchun tayyor. Checkout yakunlangandan keyin status avtomatik yangilanadi.",
    payNow: "Hozir tolash",
    created: "Yaratilgan",
    reference: "Reference",
    latestPayment: "Oxirgi tolov",
    provider: "Provider",
    amount: "Summa",
    paidAt: "Tolangan vaqt",
    purchasedItems: "Xarid qilingan itemlar",
    orderTimeline: "Order timeline",
    timelineEmpty: "Concierge jamoa operational update boshlaganda order eventlari shu yerda korinadi.",
    qty: "Soni",
  },
  checkout: {
    title: "Checkout",
    description: "{reference} orderi uchun tolovni yakunlang. Provider tasdiqlagach, order holati avtomatik yangilanadi.",
    provider: "Provider",
    amount: "Summa",
    status: "Status",
    sessionTitle: "Tolov sessiyasi",
    created: "Yaratilgan",
    expires: "Muddati tugaydi",
    sandboxNote: "Bu muhit sandbox payment provider ishlatadi. Provider tasdiqlagandan keyin order/payment flow toliq avtomatik ishlaydi va bu sahifa real hosted checkout ornini vaqtincha bosadi.",
    paidMessage: "Tolov {date} da avtomatik tasdiqlandi.",
    currentSession: "ushbu checkout sessiyasida",
    closedMessage: "Sandbox checkout hozir {status} deb belgilangan.",
    payNow: "{amount} tolash",
    simulateFailed: "Failed holatini sinash",
    simulateExpired: "Expired holatini sinash",
    simulateCanceled: "Canceled holatini sinash",
  },
  statuses: {
    pendingConfirmation: "Tasdiq kutilmoqda",
    notDetected: "Aniqlanmadi",
  },
  actions: {
    signOut: "Chiqish",
    signingOut: "Chiqilmoqda...",
  },
};

const translations: Record<AppLocale, TranslationDictionary> = {
  en,
  ru,
  uz,
};

export function getTranslations(locale: AppLocale): TranslationDictionary {
  return translations[locale] ?? translations[defaultLocale];
}
