// Wording of the legal pages, as supplied by the owner (2026-12-14). Edit the text here.
// A string is a paragraph; an array of strings is a bullet list.
// The Refund Policy is INCOMPLETE: see README, section 14.

export type LegalSection = {
  heading: string;
  blocks: readonly (string | readonly string[])[];
};

export const privacyPolicy: readonly LegalSection[] = [
  {
    "heading": "1. Introduction",
    "blocks": [
      "ILYFE GLOBAL CONSULTS LTD (\"ILYFE\", \"we\", \"our\" or \"us\") respects the privacy and confidentiality of individuals who visit our website, make enquiries, engage our services or communicate with our team.",
      "This Privacy Policy explains how we collect, use, process, store, protect and disclose personal information when you interact with our website or use our services.",
      "By using our website or voluntarily providing your personal information, you acknowledge that you have read this Privacy Policy."
    ]
  },
  {
    "heading": "2. Information We Collect",
    "blocks": [
      "Depending on the services you request, we may collect the following information:",
      [
        "Full name and contact details, including email address and telephone number.",
        "Date of birth, nationality and country of residence.",
        "Passport information and other identification details.",
        "Educational qualifications, academic records and employment history.",
        "Curriculum vitae (CV), professional experience and supporting documents.",
        "Travel history and relevant visa or immigration information.",
        "Financial information and payment confirmation where necessary for service administration.",
        "Information submitted through our website enquiry, consultation and application forms.",
        "Communications and correspondence between you and our representatives."
      ],
      "We only request information that is reasonably relevant to the service or enquiry being handled."
    ]
  },
  {
    "heading": "3. How We Use Your Information",
    "blocks": [
      "Your personal information may be used to:",
      [
        "Respond to enquiries and provide customer support.",
        "Conduct preliminary eligibility and profile assessments.",
        "Provide employment, study abroad, travel and documentation advisory services.",
        "Assist with application preparation and administrative processes.",
        "Coordinate with relevant employers, educational institutions, recruitment partners, travel providers and other authorised service providers where necessary.",
        "Process consultation bookings and service requests.",
        "Confirm payments and maintain financial records.",
        "Provide updates regarding your enquiry or ongoing service.",
        "Improve our website, services and customer experience.",
        "Meet applicable legal, regulatory and contractual obligations."
      ]
    ]
  },
  {
    "heading": "4. Sharing of Personal Information",
    "blocks": [
      "ILYFE does not sell clients' personal information.",
      "Where necessary for the delivery of a requested service, information may be shared with relevant third parties, including:",
      [
        "Employers and recruitment partners.",
        "Educational institutions and scholarship providers.",
        "Financial institutions and education loan providers.",
        "Travel agencies and relevant travel service providers.",
        "Translation and documentation service providers.",
        "Technology, website hosting and communication service providers.",
        "Government agencies, immigration authorities or other regulatory bodies where required or legally permitted."
      ],
      "We endeavour to share only information reasonably necessary for the relevant purpose.",
      "Third-party organisations may have their own privacy policies and data handling procedures. ILYFE is not responsible for independent processing activities carried out by third parties outside our control."
    ]
  },
  {
    "heading": "5. International Transfer of Information",
    "blocks": [
      "Some of the services we facilitate may involve sharing personal information with organisations or service providers located outside Nigeria.",
      "Where international transfers are necessary, we will take reasonable steps to ensure that such transfers are handled in accordance with applicable data protection requirements."
    ]
  },
  {
    "heading": "6. Data Storage and Security",
    "blocks": [
      "We take reasonable organisational and technical measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.",
      "Access to client information should be restricted to authorised personnel and service providers who require it for legitimate business purposes.",
      "However, no electronic storage system, internet transmission or communication platform can be guaranteed to be completely secure."
    ]
  },
  {
    "heading": "7. Data Retention",
    "blocks": [
      "We retain personal information only for as long as reasonably necessary to fulfil the purpose for which it was collected, provide the requested services, resolve disputes and comply with applicable legal, regulatory and record-keeping obligations.",
      "Information that is no longer required will be securely deleted, anonymised or otherwise disposed of where appropriate and legally permissible."
    ]
  },
  {
    "heading": "8. Your Privacy Rights",
    "blocks": [
      "Subject to applicable laws, you may have the right to:",
      [
        "Request access to your personal information.",
        "Request correction of inaccurate or incomplete information.",
        "Request deletion of personal information where legally applicable.",
        "Object to or request restriction of certain processing activities.",
        "Withdraw consent where processing is based on consent.",
        "Request information about how your personal data is being processed.",
        "Lodge a complaint with the relevant data protection authority."
      ],
      "To exercise these rights, please contact us using the details provided below."
    ]
  },
  {
    "heading": "9. Cookies and Website Analytics",
    "blocks": [
      "Our website may use cookies and similar technologies to improve functionality, understand website usage and enhance user experience.",
      "Where applicable, visitors will be provided with appropriate information and choices regarding non-essential cookies."
    ]
  },
  {
    "heading": "10. Third-Party Websites",
    "blocks": [
      "Our website may contain links to external websites, platforms or service providers. We do not control the privacy practices or content of these external websites.",
      "Visitors are encouraged to review the relevant privacy policies before submitting personal information to third parties."
    ]
  },
  {
    "heading": "11. Children's Information",
    "blocks": [
      "Our services are primarily intended for adults. Where a service involves a minor, personal information should be provided by a parent, legal guardian or another person legally authorised to act on the minor's behalf."
    ]
  },
  {
    "heading": "12. Changes to This Policy",
    "blocks": [
      "ILYFE reserves the right to update this Privacy Policy when necessary to reflect changes in our operations, services or applicable legal requirements.",
      "The revised version will be published on our website with an updated effective date."
    ]
  },
  {
    "heading": "13. Contact Us",
    "blocks": [
      "For privacy-related enquiries, requests or complaints, please contact:",
      "ILYFE GLOBAL CONSULTS LTD",
      "Email: ilyfetravels@outlook.com",
      "Email: info@ilyfeglobalconsults.com"
    ]
  }
];

export const terms: readonly LegalSection[] = [
  {
    "heading": "1. Introduction",
    "blocks": [
      "These Terms and Conditions govern your access to and use of the ILYFE GLOBAL CONSULTS LTD website and services.",
      "By accessing our website, submitting an enquiry, making a booking or engaging our services, you agree to be bound by these Terms and Conditions.",
      "If you do not agree with these terms, you should discontinue the use of our website and services."
    ]
  },
  {
    "heading": "2. About Our Services",
    "blocks": [
      "ILYFE GLOBAL CONSULTS LTD provides consultancy, advisory, coordination and administrative support services relating to:",
      [
        "International employment and work authorisation opportunities.",
        "Employer-sponsored employment pathways.",
        "Study abroad and educational advisory services.",
        "Scholarship and education loan opportunities.",
        "International travel and tourism coordination.",
        "Travel documentation and application support.",
        "Schengen visa self-application education and masterclasses.",
        "International maternity travel advisory.",
        "General consultation and eligibility assessments."
      ],
      "The exact scope of each service will be communicated to the client before engagement."
    ]
  },
  {
    "heading": "3. Eligibility and Client Responsibilities",
    "blocks": [
      "Clients engaging our services are responsible for:",
      [
        "Providing accurate, complete and truthful personal information.",
        "Submitting genuine and valid supporting documents.",
        "Disclosing relevant immigration, employment, educational and travel history.",
        "Responding promptly to requests for additional information.",
        "Meeting applicable eligibility and documentation requirements.",
        "Attending scheduled appointments where applicable.",
        "Complying with relevant immigration, travel, employment and educational regulations.",
        "Making payments according to the agreed payment schedule."
      ],
      "ILYFE reserves the right to suspend or discontinue services where a client provides false information, submits fraudulent documents, engages in misconduct or fails to fulfil essential obligations."
    ]
  },
  {
    "heading": "4. Service Engagement and Payment",
    "blocks": [
      "A service engagement will commence once the applicable requirements have been communicated, accepted and fulfilled by the client.",
      "Fees, payment stages, deliverables and applicable conditions will be communicated before the commencement of the relevant service.",
      "Unless expressly agreed otherwise in writing:",
      [
        "Payments must be made through payment channels officially communicated by ILYFE.",
        "Clients should retain their payment receipts and transaction evidence.",
        "Payments made to unauthorised individuals or third parties are not automatically recognised as payments to ILYFE.",
        "Additional services or expenses outside the original agreement may attract additional charges, subject to prior communication and agreement."
      ]
    ]
  },
  {
    "heading": "5. Third-Party Service Providers",
    "blocks": [
      "Some services may involve independent employers, recruitment partners, educational institutions, financial institutions, travel agencies, accommodation providers, translation agencies or other external organisations.",
      "ILYFE may coordinate with such parties to facilitate the services requested by clients.",
      "However, the independent decisions, obligations, performance and conduct of third-party organisations remain subject to their respective terms, policies and applicable laws."
    ]
  },
  {
    "heading": "6. Employment and Work Opportunities",
    "blocks": [
      "Employment opportunities advertised or communicated by ILYFE are subject to availability, employer requirements, recruitment procedures and applicable immigration regulations.",
      "Submitting an enquiry or engaging ILYFE does not automatically establish an employment relationship between the client and ILYFE or any prospective employer.",
      "Job offers, employment contracts, sponsorship arrangements and recruitment decisions are made by the relevant employers or authorised recruitment partners.",
      "ILYFE does not guarantee job placement, employer sponsorship, work permit issuance or immigration approval."
    ]
  },
  {
    "heading": "7. Immigration and Visa Applications",
    "blocks": [
      "ILYFE may provide administrative assistance, documentation guidance and general application support in relation to relevant immigration processes.",
      "All immigration applications remain subject to the requirements, assessment procedures and decisions of the appropriate government authorities.",
      "Clients are responsible for ensuring that their information and supporting documents are genuine and accurate.",
      "ILYFE does not control government processing times, appointment availability, application outcomes or changes to immigration policies."
    ]
  },
  {
    "heading": "8. Study Abroad and Education Financing",
    "blocks": [
      "Admission decisions are made by the relevant educational institutions.",
      "Scholarship awards are determined by the respective scholarship providers, while education loan applications are subject to the requirements and independent approval decisions of the relevant lenders.",
      "ILYFE does not guarantee university admission, scholarship awards, loan approval or the availability of any particular funding arrangement."
    ]
  },
  {
    "heading": "9. Travel and Tourism Services",
    "blocks": [
      "Travel planning, reservations, visa support and related arrangements are subject to the conditions of airlines, accommodation providers, travel operators, consulates and other relevant service providers.",
      "Clients are responsible for complying with destination entry requirements, travel restrictions, health requirements and other applicable regulations.",
      "Any travel reservations or arrangements made through third parties may also be subject to their respective cancellation, amendment and refund policies."
    ]
  },
  {
    "heading": "10. Accuracy of Website Information",
    "blocks": [
      "ILYFE endeavours to ensure that information published on its website is accurate and current.",
      "However, opportunities, fees, requirements, eligibility criteria, processing timelines and immigration policies may change without prior notice.",
      "Information published on the website is provided for general guidance and should not be treated as a guarantee of eligibility or a guaranteed outcome."
    ]
  },
  {
    "heading": "11. Intellectual Property",
    "blocks": [
      "All website content, including the ILYFE name, logo, branding, text, graphics and original materials, belongs to ILYFE GLOBAL CONSULTS LTD or its respective rights holders.",
      "No material may be reproduced, distributed, modified or commercially exploited without prior written permission, except where permitted by law."
    ]
  },
  {
    "heading": "12. Limitation of Liability",
    "blocks": [
      "To the extent permitted by applicable law, ILYFE shall not be responsible for losses arising solely from:",
      [
        "Decisions made independently by immigration authorities, employers, educational institutions or financial institutions.",
        "Changes in government policies, immigration rules or third-party requirements.",
        "Delays or disruptions caused by external service providers.",
        "Incorrect or misleading information supplied by clients.",
        "Circumstances beyond ILYFE's reasonable control."
      ],
      "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law, including liability for fraud, wilful misconduct or other non-excludable obligations."
    ]
  },
  {
    "heading": "13. Suspension or Termination of Services",
    "blocks": [
      "ILYFE may suspend or terminate a service engagement where a client:",
      [
        "Provides fraudulent or misleading information.",
        "Uses the company's services for unlawful purposes.",
        "Fails to meet agreed payment obligations.",
        "Acts abusively towards staff or representatives.",
        "Breaches the agreed service terms."
      ],
      "Any outstanding financial obligations and applicable refund provisions will be addressed in accordance with the relevant agreement and Refund Policy."
    ]
  },
  {
    "heading": "14. Governing Law",
    "blocks": [
      "These Terms and Conditions shall be governed by the laws of the Federal Republic of Nigeria, subject to applicable mandatory laws and regulations governing the relevant services and transactions."
    ]
  },
  {
    "heading": "15. Changes to These Terms",
    "blocks": [
      "ILYFE reserves the right to amend these Terms and Conditions when necessary.",
      "Updated terms will be published on the website. Any material changes affecting an existing service engagement will be communicated as appropriate."
    ]
  },
  {
    "heading": "16. Contact Information",
    "blocks": [
      "For questions relating to these Terms and Conditions:",
      "ILYFE GLOBAL CONSULTS LTD",
      "Email: ilyfetravels@outlook.com",
      "Email: info@ilyfeglobalconsults.com"
    ]
  }
];

export const refundPolicy: readonly LegalSection[] = [
  {
    "heading": "1. Introduction",
    "blocks": [
      "At ILYFE GLOBAL CONSULTS LTD, we are committed to providing transparent service arrangements and clear communication regarding payments, deliverables and client obligations.",
      "This Refund and Cancellation Policy explains the circumstances under which clients may request cancellations or refunds for services purchased from ILYFE.",
      "By engaging our services, clients acknowledge and agree to the provisions outlined below, subject to applicable consumer protection laws."
    ]
  },
  {
    "heading": "2. General Payment Conditions",
    "blocks": [
      "All applicable service fees, payment stages and agreed deliverables will be communicated to clients before a service commences.",
      "Clients are encouraged to review the service description, payment arrangements and applicable conditions carefully before making payment.",
      "A payment receipt or acknowledgement will be provided in accordance with the company's payment procedures."
    ]
  },
  {
    "heading": "3. Eligibility for Refunds",
    "blocks": [
      "A client may be eligible for a full or partial refund in circumstances including:",
      [
        "ILYFE is unable to commence an agreed service after receiving payment.",
        "ILYFE cancels a service and cannot provide an agreed alternative.",
        "A service paid for has not been delivered, and the client is entitled to a refund under the applicable agreement or law.",
        "A duplicate or erroneous payment has been confirmed.",
        "A service is terminated by ILYFE before the agreed work is completed, in which case the unearned portion of the applicable fee will be assessed for refund."
      ],
      "All refund requests will be reviewed based on the specific service agreement, work already completed, third-party commitments and applicable legal requirements."
    ]
  },
  {
    "heading": "4. Non-Refundable Costs and Third-Party Payments",
    "blocks": [
      "Certain payments may be non-refundable once committed or paid to external organisations, including:",
      [
        "Government visa and application fees.",
        "Immigration and permit processing fees.",
        "University application fees.",
        "Examination and assessment fees.",
        "Third-party recruitment or service provider charges.",
        "Translation, certification and documentation expenses.",
        "Travel reservations and other external booking costs."
      ],
      "Where such payments have been made or committed on the client's behalf, they may not be recoverable.",
      "However, ILYFE will communicate relevant third-party charges and their refund conditions before payment wherever reasonably practicable.",
      "Any amount that is refundable under the relevant third-party policy or applicable law will be handled accordingly."
    ]
  },
  {
    "heading": "5. Cancellation by the Client",
    "blocks": [
      "Clients who wish to cancel an ongoing service must submit a written cancellation request through the company's official communication channels.",
      "The amount refundable, if any, will depend on:",
      [
        "The stage reached in the service process.",
        "The work already completed.",
        "Administrative and third-party expenses incurred.",
        "Any non-refundable commitments made on the client's behalf.",
        "The applicable service agreement and consumer protection requirements."
      ],
      "A cancellation request does not automatically entitle a client to a full refund."
    ]
  },
  {
    "heading": "6. Refunds Following Visa or Application Refusal",
    "blocks": [
      "Visa, work permit, study admission, scholarship and education loan applications are assessed by independent authorities or institutions.",
      "A refusal or unsuccessful outcome does not automatically establish that ILYFE has failed to provide its agreed service.",
      "Where ILYFE has properly delivered the agreed consultancy, documentation or administrative support, the service fee may remain payable and may not be refundable merely because an application was unsuccessful.",
      "However, any refund specifically promised under an individual service agreement, or required by applicable law, will be honoured."
    ]
  },
  {
    "heading": "7. Employment and Employer-Related Changes",
    "blocks": [
      "Employment opportunities may be affected by employer decisions, recruitment changes, withdrawal of vacancies, sponsorship availability or other circumstances beyond ILYFE's direct control.",
      "Where an opportunity becomes unavailable, ILYFE will communicate the situation and, where reasonably possible, discuss available alternatives.",
      "Any refund entitlement will depend on the agreed service deliverables, work already performed, third-party commitments and applicable legal requirements."
    ]
  },
  {
    "heading": "8. Instalment Payments",
    "blocks": [
      "Where a client is permitted to pay in instalments, each payment must follow the agreed schedule.",
      "Failure to complete an instalment may result in a temporary suspension of services until outstanding payments are resolved.",
      "Any refund assessment will consider the payments received, services already delivered and expenses incurred."
    ]
  },
  {
    "heading": "9. Refund Request Procedure",
    "blocks": [
      "To request a refund, clients should send an email to the company's official support address containing:",
      [
        "Full name.",
        "Registered telephone number.",
        "Service engaged.",
        "Date and amount of payment.",
        "Payment receipt or transaction evidence.",
        "Reason for the refund request."
      ],
      "ILYFE will acknowledge the request and review it within a reasonable period.",
      "Where a refund is approved, the client will be informed of the approved amount and expected processing arrangements.",
      "Refunds will ordinarily be returned through the original payment method or another mutually agreed and verifiable method."
    ]
  },
  {
    "heading": "10. Refund Processing Time",
    "blocks": [
      "Approved refunds will be processed within a reasonable period, ordinarily within 14–30 business days after approval, subject to banking procedures, payment provider timelines and any necessary verification.",
      "Where delays occur, the client will be informed."
    ]
  },
  {
    "heading": "11. Disputes and Complaints",
    "blocks": [
      "Clients who disagree with a refund decision may submit a written complaint for further review."
    ]
  }
];
