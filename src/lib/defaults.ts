import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Opticals";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "opticals",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8009",
  frontendPort: 3009,
  navShowcaseLabel: "Eyewear Catalog",
  theme: {
  "heroBg": "from-[#2D1B14] via-[#3A241B] to-[#4A2E22]",
  "accentBg": "bg-[#D95D39] hover:bg-[#BF4B2A] text-[#FFFDF9]",
  "accentText": "text-[#D95D39]",
  "accentSoft": "bg-[#F6E7D4] text-[#2D1B14] border-[#E6D5C1]",
  "badgeDark": "bg-[#4A6B53]/20 text-[#FDF6EC] border-[#4A6B53]/40",
  "surfaceTint": "bg-[#FDF6EC]",
  "primaryHex": "#2D1B14",
  "accentHex": "#D95D39"
},
  inquiryTypes: [
  {
    "value": "eye_exam",
    "label": "Book Comprehensive Digital Eye Exam"
  },
  {
    "value": "frame_styling",
    "label": "Frame Styling & Studio Visit"
  },
  {
    "value": "contact_lens_trial",
    "label": "Contact Lens Consultation"
  },
  {
    "value": "warranty_repair",
    "label": "Warranty Claim / Frame Adjustment"
  },
  {
    "value": "general",
    "label": "General Optical Inquiry"
  }
],
  extraFields: [
  {
    "key": "preferred_branch",
    "label": "Preferred Optical Studio",
    "placeholder": "e.g., SoHo Flagship, NY / Silver Lake, LA"
  },
  {
    "key": "eyewear_need",
    "label": "Primary Vision Requirement",
    "placeholder": "e.g., Progressive Lenses / Blue-Light / Sunglasses"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Digital Optometry Exam",
    "desc": `Precision clinical optometry testing with digital prescription archiving inside ${BRAND_LOGO_TEXT}.`
  },
  {
    "step": "02",
    "title": "Curated Frame & Lens Pairing",
    "desc": "Match independent designer frames with high-index, blue-light, photochromic, or progressive optics."
  },
  {
    "step": "03",
    "title": "In-House Optical Lab & QC",
    "desc": "Barcode-tracked Lab Job Cards verify lens power, optical centering, and coating finish."
  },
  {
    "step": "04",
    "title": "Custom Fit & Lifelong Care",
    "desc": "Precision temple fitting, FSA/HSA itemized receipts, warranty protection, and complimentary ultrasonic tune-ups."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "Independent Eyewear Atelier, Optometry Studios & Optical Lab ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "FSA / HSA & Vision Insurance Friendly \u2022 Complimentary Digital Eye Exam Consultation at All US Studios",
  "announcement_active": true,
  "hero_badge": "Clinical Optometry \u2022 Independent US Eyewear & Lab ERP",
  "hero_title": "Crystal-Clear Vision, Designer Frames & In-House Precision Lens Lab",
  "hero_subtitle": `Browse independent designer frames, digital progressive and blue-light lenses, FSA/HSA-eligible eyewear, and US studio locations with in-house optical labs \u2014 powered live by ${BRAND_LOGO_TEXT} ERP.`,
  "hero_cta_text": "Book Digital Eye Exam",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Explore Eyewear Catalog",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Designer Frame Styles",
      "value": "2,400",
      "suffix": "+"
    },
    {
      "label": "Authentic Global Brands",
      "value": "45",
      "suffix": "+"
    },
    {
      "label": "Lab Precision Tolerance",
      "value": "0.01",
      "suffix": "mm"
    },
    {
      "label": "Happy Vision Patrons",
      "value": "85K",
      "suffix": "+"
    }
  ],
  "features_section_title": "Clinical Precision Meets Contemporary Eyewear Style",
  "features_section_subtitle": "From automated eye measurements and prescription archiving to in-house edging labs, FSA/HSA billing, and lifelong care.",
  "features_json": [
    {
      "title": "Comprehensive Optometry Exams",
      "description": "Precision autorefractometry, binocular balancing, and digital prescription archiving by licensed Doctors of Optometry.",
      "icon": "eye",
      "badge": "Clinical"
    },
    {
      "title": "Curated Independent Frames",
      "description": "Japanese titanium, Italian acetate, rimless, and featherweight frames tailored to every face geometry.",
      "icon": "glasses",
      "badge": "Frames"
    },
    {
      "title": "High-Index & Blue-Light Lenses",
      "description": "Anti-glare, photochromic, polarized, and digital freeform progressive lens engineering.",
      "icon": "sparkles",
      "badge": "Optics"
    },
    {
      "title": "In-House Optical Lab & QC",
      "description": "Barcode-tracked lab job cards with multi-stage quality inspection before fitting.",
      "icon": "microscope",
      "badge": "Lab Craft"
    },
    {
      "title": "Contact Lens Clinic",
      "description": "Daily, monthly, toric, and multifocal breathable contact lenses with guided trial fittings.",
      "icon": "circle-dot",
      "badge": "Contacts"
    },
    {
      "title": "FSA / HSA & Warranty Care",
      "description": "Itemized vision insurance receipts, ultrasonic cleaning, nose-pad tuning, and verified lens coating warranties.",
      "icon": "wrench",
      "badge": "Aftercare"
    }
  ],
  "showcase_title": "Live Eyewear Catalog, Designer Brands & US Studios",
  "showcase_subtitle": `Synced directly from our ${BRAND_LOGO_TEXT} Laravel ERP \u2014 filter frames, prescription lenses, and contact lenses in USD by category and brand.`,
  "testimonials_json": [
    {
      "name": "Liam McAllister",
      "role": "Product Designer",
      "organization": "SoHo Studio, New York",
      "quote": "The optometrist spent 25 thorough minutes measuring my exact pupillary distance and accepted my FSA card seamlessly \u2014 zero eye strain from day one.",
      "rating": 5
    },
    {
      "name": "Maya Cruz",
      "role": "Architect",
      "organization": "Silver Lake Studio, Los Angeles",
      "quote": "Having an in-house lab meant my high-index lenses were fitted, QC-checked, and ready in under 24 hours.",
      "rating": 5
    },
    {
      "name": "Dr. Nathan Coleman",
      "role": "Repeat Patron",
      "organization": "South Congress Studio, Austin",
      "quote": "They keep my entire prescription history on file and provide itemized vision insurance receipts so reordering sunglasses or contacts takes two minutes.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the frames, lenses, and brands shown live from your studio inventory?",
      "answer": `Yes! Every product SKU, retail price, studio USD price, brand, category, and in-house lab badge loads directly from ${BRAND_LOGO_TEXT} ERP.`
    },
    {
      "question": "How do I book an eye exam or frame styling appointment?",
      "answer": "Submit your preferred US studio and time slot via our Contact page; our optical studio managers see it immediately in the Admin Panel."
    },
    {
      "question": "Do you craft high-power and progressive lenses in-house?",
      "answer": "Yes, our lab-equipped studios in New York and Los Angeles process digital prescriptions through barcode-tracked Lab Job Cards and strict Quality Control."
    },
    {
      "question": "What warranty covers lenses and frames, and do you accept FSA/HSA?",
      "answer": "All branded frames and coated prescription lenses include official manufacturer and coating warranties, and we accept FSA/HSA cards with itemized receipts for vision insurance reimbursement."
    }
  ],
  "cta_banner_title": "See the World in Sharper Detail",
  "cta_banner_subtitle": "Book a comprehensive digital eye exam or visit our studios in New York, Los Angeles, Austin, or Seattle.",
  "cta_banner_button_text": "Schedule Eye Exam",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT}`,
  "about_subtitle": "Combining clinical optometry, precision lens manufacturing, and independent eyewear design.",
  "about_story": `${BRAND_LOGO_TEXT} bridges the gap between clinical eye-care precision and independent American eyewear design. Powered by our Optical Studio & Lab ERP, we maintain longitudinal customer prescription records, stock authentic global frame and lens houses, accept FSA/HSA benefits, and track every pair through our optical edging laboratory and quality-control desk for guaranteed visual comfort.`,
  "mission": "To deliver accurate clinical vision care and impeccably crafted eyewear with transparent USD pricing and lifelong aftercare.",
  "vision": "To be the most trusted independent optical studio network where precision optometry and contemporary style elevate everyday sight.",
  "values_json": [
    {
      "title": "Optical Accuracy",
      "description": "Zero compromise on prescription measurements, pupillary alignment, and lab QC."
    },
    {
      "title": "100% Authenticity",
      "description": "Authorized dealer for independent frame houses and certified optical lens makers."
    },
    {
      "title": "Lifelong Aftercare",
      "description": "Complimentary adjustments, cleanings, FSA/HSA documentation, and transparent warranty support."
    }
  ],
  "team_json": [
    {
      "name": "Dr. Abigail Pierce, OD",
      "role": "Chief Clinical Optometrist",
      "bio": "16 years specializing in binocular vision, progressive adaptation, and specialty contact lenses."
    },
    {
      "name": "Lucas Chang",
      "role": "Head of Eyewear Curation",
      "bio": "Sources ergonomic Japanese titanium, Italian acetate, and lightweight performance eyewear."
    },
    {
      "name": "Daniel Fletcher",
      "role": "Optical Lab & QC Director",
      "bio": "Leads precision digital edging, lens tinting, and multi-point quality assurance."
    }
  ],
  "contact_email": "care@thrumble-opticals.com",
  "contact_phone": "+1 (512) 555-0183",
  "contact_address": "1510 South Congress Avenue, Suite 104, Austin, TX 78704",
  "business_hours": "Mon \u2013 Sun: 10:00 AM \u2013 7:00 PM EST",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Personal & Optical Information Collected\nWhen you book an eye exam, inquire about eyewear, or place an order with ${BRAND_LOGO_TEXT}, we collect your name, contact details, preferred studio, and (during optometry visits) eye measurements and spectacle/contact lens prescriptions.\n\n## 2. How We Use Your Data\nWe use your information to schedule optometry exams, craft custom lenses in our optical lab, prepare FSA/HSA and vision insurance itemized receipts, fulfill warranty or repair requests, and enable effortless future reorders.\n\n## 3. Protection of Prescription Records\nOptical prescriptions, eye measurements, and customer billing histories are securely archived inside our access-controlled Optical ERP in alignment with US healthcare privacy standards and applicable state privacy laws, including the California Consumer Privacy Act (CCPA) and New York SHIELD Act.\n\n## 4. No Third-Party Sale\nWe never sell customer data. Details are shared only with authorized lens laboratories when fabricating specialized custom optics or with vision insurance carriers at your explicit request.\n\n## 5. Privacy Contact\nTo request a copy of your prescription or exercise your CCPA/state privacy rights, write to care@thrumble-opticals.com.`,
  "terms_of_service_content": `## 1. Product Catalog & Pricing\nEyewear frames, lenses, and USD prices listed on this site are synced from ${BRAND_LOGO_TEXT} ERP. Applicable state sales tax (where required for non-prescription eyewear) is calculated at studio checkout. Eligible purchases qualify for FSA/HSA payment and itemized out-of-network vision insurance receipts.\n\n## 2. Custom Prescription Lenses\nPrescription lenses are custom-edged to your individual optical parameters and frame geometry; once lab processing begins, custom lens orders cannot be cancelled except under our adaptation guarantee.\n\n## 3. Adaptation & Warranty Support\nWe offer a 30-day prescription adaptation check and honor manufacturer warranties against coating peeling or manufacturing defects.\n\n## 4. Eye Examination Notice\nOptometry eye exams screen for refractive accuracy and visual comfort; for medical ocular pathology, our licensed optometrists will refer you to an ophthalmologist. Copies of your finalized prescription are provided in compliance with the FTC Eyeglass Rule.\n\n## 5. Governing Law\nThese terms are governed by the laws of the State of New York, USA (and applicable California consumer protections including CCPA for California residents), subject to the jurisdiction of courts in New York County, NY.`,
  "footer_description": `Independent eyewear atelier, clinical optometry & in-house optical labs powered by ${BRAND_LOGO_TEXT} ERP.`,
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/opticals-erp",
    "twitter": "https://x.com/opticals_erp",
    "instagram": "https://instagram.com/opticals.erp"
  },
  "primary_color": "#2D1B14",
  "accent_color": "#D95D39"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "opticals",
  "stats": {
    "products_count": 2410,
    "brands_count": 46,
    "categories_count": 12,
    "branches_count": 8,
    "prescriptions_count": 19200,
    "lab_jobs_count": 14650
  },
  "brands": [
    {
      "id": 1,
      "name": "Ray-Ban",
      "code": "RB",
      "is_active": true
    },
    {
      "id": 2,
      "name": "Essilor Crizal",
      "code": "ESS",
      "is_active": true
    },
    {
      "id": 3,
      "name": "Zeiss Vision",
      "code": "ZSS",
      "is_active": true
    },
    {
      "id": 4,
      "name": "Oakley",
      "code": "OAK",
      "is_active": true
    },
    {
      "id": 5,
      "name": "Silhouette Titanium",
      "code": "SIL",
      "is_active": true
    },
    {
      "id": 6,
      "name": "Acuvue",
      "code": "ACV",
      "is_active": true
    }
  ],
  "categories": [
    {
      "id": 1,
      "name": "Eyeglasses & Frames",
      "slug": "frames",
      "type": "frame",
      "default_tax_rate": 0
    },
    {
      "id": 2,
      "name": "Prescription Lenses",
      "slug": "lenses",
      "type": "lens",
      "default_tax_rate": 0
    },
    {
      "id": 3,
      "name": "Contact Lenses",
      "slug": "contact-lenses",
      "type": "contact_lens",
      "default_tax_rate": 0
    },
    {
      "id": 4,
      "name": "Polarized Sunglasses",
      "slug": "sunglasses",
      "type": "sunglass",
      "default_tax_rate": 8.875
    }
  ],
  "products": [
    {
      "id": 1,
      "brand_id": 5,
      "category_id": 1,
      "name": "FeatherLite Beta-Titanium Rimless Frame",
      "sku": "OPT-FRM-101",
      "product_type": "frame",
      "mrp": 395,
      "selling_price": 345,
      "tax_rate": 0,
      "model_no": "ST-5521"
    },
    {
      "id": 2,
      "brand_id": 1,
      "category_id": 1,
      "name": "Heritage Tortoise Acetate Clubframe",
      "sku": "OPT-FRM-204",
      "product_type": "frame",
      "mrp": 245,
      "selling_price": 195,
      "tax_rate": 0,
      "model_no": "RB-5154"
    },
    {
      "id": 3,
      "brand_id": 3,
      "category_id": 2,
      "name": "Digital BlueGuard 1.67 Thin Anti-Glare Lens Pair",
      "sku": "OPT-LNS-310",
      "product_type": "lens",
      "mrp": 185,
      "selling_price": 145,
      "tax_rate": 0,
      "model_no": "ZS-BG167"
    },
    {
      "id": 4,
      "brand_id": 2,
      "category_id": 2,
      "name": "Varilux Freeform Progressive Photochromic Lenses",
      "sku": "OPT-LNS-405",
      "product_type": "lens",
      "mrp": 380,
      "selling_price": 325,
      "tax_rate": 0,
      "model_no": "ES-VXP"
    },
    {
      "id": 5,
      "brand_id": 6,
      "category_id": 3,
      "name": "Oasys Hydraluxe Daily Breathable (30 Pack)",
      "sku": "OPT-CL-512",
      "product_type": "contact_lens",
      "mrp": 78,
      "selling_price": 65,
      "tax_rate": 0,
      "model_no": "ACV-30D"
    },
    {
      "id": 6,
      "brand_id": 4,
      "category_id": 4,
      "name": "Holbrook Prizm Polarized Performance Sunglasses",
      "sku": "OPT-SUN-602",
      "product_type": "sunglass",
      "mrp": 265,
      "selling_price": 225,
      "tax_rate": 8.875,
      "model_no": "OO-9102"
    }
  ],
  "branches": [
    {
      "id": 1,
      "name": "SoHo Flagship & Optical Lab",
      "code": "NYC-SH",
      "city": "New York",
      "state": "NY",
      "phone": "+1 (212) 555-0176",
      "has_lab": true,
      "is_headquarters": true
    },
    {
      "id": 2,
      "name": "Silver Lake Vision Studio & Lab",
      "code": "LA-SL",
      "city": "Los Angeles",
      "state": "CA",
      "phone": "+1 (323) 555-0149",
      "has_lab": true,
      "is_headquarters": false
    },
    {
      "id": 3,
      "name": "South Congress Eyewear Atelier",
      "code": "ATX-SC",
      "city": "Austin",
      "state": "TX",
      "phone": "+1 (512) 555-0183",
      "has_lab": false,
      "is_headquarters": false
    },
    {
      "id": 4,
      "name": "Capitol Hill Optometry Studio",
      "code": "SEA-CH",
      "city": "Seattle",
      "state": "WA",
      "phone": "+1 (206) 555-0162",
      "has_lab": false,
      "is_headquarters": false
    }
  ]
};
