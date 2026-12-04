import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "opticals",
  brand: "thrumble.opticals",
  defaultApiUrl: "http://127.0.0.1:8009",
  frontendPort: 3009,
  navShowcaseLabel: "Eyewear Catalog",
  theme: {
  "heroBg": "from-[#09090B] via-[#18181B] to-[#27272A]",
  "accentBg": "bg-cyan-600 hover:bg-cyan-700 text-white",
  "accentText": "text-cyan-700",
  "accentSoft": "bg-cyan-50 text-cyan-900 border-cyan-200",
  "badgeDark": "bg-cyan-400/15 text-cyan-200 border-cyan-400/30",
  "surfaceTint": "bg-zinc-50",
  "primaryHex": "#18181B",
  "accentHex": "#0891B2"
},
  inquiryTypes: [
  {
    "value": "eye_exam",
    "label": "Book Computerized Eye Exam"
  },
  {
    "value": "frame_styling",
    "label": "Frame Styling & Store Visit"
  },
  {
    "value": "contact_lens_trial",
    "label": "Contact Lens Consultation"
  },
  {
    "value": "warranty_repair",
    "label": "Warranty Claim / Frame Repair"
  },
  {
    "value": "general",
    "label": "General Optical Inquiry"
  }
],
  extraFields: [
  {
    "key": "preferred_branch",
    "label": "Preferred Optical Store",
    "placeholder": "e.g., Jubilee Hills Flagship Studio"
  },
  {
    "key": "eyewear_need",
    "label": "Primary Vision Requirement",
    "placeholder": "e.g., Progressive Lenses / Blue-Cut / Sunglasses"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Computerized Eye Exam",
    "desc": "Precision optometry testing with digital prescription archiving inside thrumble.opticals."
  },
  {
    "step": "02",
    "title": "Curated Frame & Lens Pairing",
    "desc": "Match authentic designer frames with high-index, blue-cut, photochromic, or progressive optics."
  },
  {
    "step": "03",
    "title": "In-House Optical Lab & QC",
    "desc": "Barcode-tracked Lab Job Cards verify lens power, optical centering, and coating finish."
  },
  {
    "step": "04",
    "title": "Custom Fit & Lifelong Care",
    "desc": "Precision temple fitting, GST warranty protection, and complimentary ultrasonic tune-ups."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.opticals",
  "tagline": "Precision Optometry, Designer Eyewear & Optical Lab ERP",
  "logo_text": "thrumble.opticals",
  "announcement_bar": "Complimentary Digital Eye Exam & Blue-Cut Lens Upgrade Consultation at All Optical Stores",
  "announcement_active": true,
  "hero_badge": "Clinical Optometry \u2022 Live Eyewear & Lab ERP",
  "hero_title": "Crystal-Clear Vision, Designer Frames & In-House Precision Lens Lab",
  "hero_subtitle": "Browse authentic designer frames, digital progressive and blue-cut lenses, global eyewear brands, and store branches with optical labs \u2014 powered live by thrumble.opticals ERP.",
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
  "features_section_subtitle": "From automated eye measurements and prescription archiving to in-house edging labs and warranty care.",
  "features_json": [
    {
      "title": "Computerized Optometry Exams",
      "description": "Precision autorefractometry, binocular balancing, and digital prescription archiving.",
      "icon": "eye",
      "badge": "Clinical"
    },
    {
      "title": "Curated Designer Frames",
      "description": "Titanium, acetate, rimless, and featherweight frames sized for every face geometry.",
      "icon": "glasses",
      "badge": "Frames"
    },
    {
      "title": "High-Index & Blue-Cut Lenses",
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
      "title": "Warranty & Precision Repairs",
      "description": "Ultrasonic cleaning, nose-pad tuning, hinge repairs, and verified lens coating warranties.",
      "icon": "wrench",
      "badge": "Aftercare"
    }
  ],
  "showcase_title": "Live Eyewear Catalog, Designer Brands & Store Branches",
  "showcase_subtitle": "Synced directly from our thrumble.opticals Laravel ERP \u2014 filter frames, prescription lenses, and contact lenses by category and brand.",
  "testimonials_json": [
    {
      "name": "Anirudh Menon",
      "role": "Product Designer",
      "organization": "Progressive Blue-Cut Order",
      "quote": "The optometrist took 25 thorough minutes measuring my exact pupillary distance \u2014 zero eye strain from day one.",
      "rating": 5
    },
    {
      "name": "Sonalika Bose",
      "role": "Architect",
      "organization": "Titanium Rimless Frame",
      "quote": "Having an in-house lab meant my high-index lenses were fitted, QC-checked, and ready in under 24 hours.",
      "rating": 5
    },
    {
      "name": "Dr. Vivek Kulkarni",
      "role": "Repeat Patron",
      "organization": "Contact Lens & Sunglasses",
      "quote": "They keep my entire prescription history on file so reordering sunglasses or contact lenses takes two minutes.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the frames, lenses, and brands shown live from your store inventory?",
      "answer": "Yes! Every product SKU, MRP, selling price, brand, category, and branch lab badge loads directly from thrumble.opticals ERP."
    },
    {
      "question": "How do I book an eye test or frame styling appointment?",
      "answer": "Submit your preferred store branch and time slot via our Contact page; our optical store managers see it immediately in the Admin Panel."
    },
    {
      "question": "Do you craft high-power and progressive lenses in-house?",
      "answer": "Yes, our lab-equipped branches process digital prescriptions through barcode-tracked Lab Job Cards and strict Quality Control."
    },
    {
      "question": "What warranty covers lenses and frames?",
      "answer": "All branded frames and coated prescription lenses include official manufacturer and coating warranties logged on your GST invoice."
    }
  ],
  "cta_banner_title": "See the World in Sharper Detail",
  "cta_banner_subtitle": "Book a complimentary computerized eye checkup or visit your nearest thrumble.opticals studio.",
  "cta_banner_button_text": "Schedule Eye Checkup",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.opticals",
  "about_subtitle": "Combining clinical optometry, precision lens manufacturing, and curated eyewear fashion.",
  "about_story": "thrumble.opticals bridges the gap between clinical eye-care precision and modern eyewear design. Powered by our Optical Store & Lab ERP, we maintain longitudinal customer prescription records, stock authentic global frame and lens brands, and track every pair through our optical edging laboratory and quality-control desk for guaranteed visual comfort.",
  "mission": "To deliver accurate clinical vision care and impeccably crafted eyewear with honest pricing and lifelong aftercare.",
  "vision": "To be the most trusted optical studio network where precision optometry and contemporary style elevate everyday sight.",
  "values_json": [
    {
      "title": "Optical Accuracy",
      "description": "Zero compromise on prescription measurements, pupillary alignment, and lab QC."
    },
    {
      "title": "100% Authenticity",
      "description": "Authorized dealer for genuine frame houses and certified optical lens makers."
    },
    {
      "title": "Lifelong Aftercare",
      "description": "Complimentary adjustments, cleanings, and transparent repair & warranty support."
    }
  ],
  "team_json": [
    {
      "name": "Dr. Rohini Subramanian, M.Optom",
      "role": "Chief Clinical Optometrist",
      "bio": "16 years specializing in binocular vision, progressive adaptation, and specialty contact lenses."
    },
    {
      "name": "Arjun Malhotra",
      "role": "Head of Eyewear Curation",
      "bio": "Sources ergonomic titanium, Japanese acetate, and lightweight performance eyewear."
    },
    {
      "name": "Satish Deshpande",
      "role": "Optical Lab & QC Director",
      "bio": "Leads precision digital edging, lens tinting, and multi-point quality assurance."
    }
  ],
  "contact_email": "care@thrumble-opticals.com",
  "contact_phone": "+91 40 2354 6700",
  "contact_address": "Studio 12, Jubilee Hills Road No. 36, Hyderabad, Telangana 500033",
  "business_hours": "Mon \u2013 Sun: 10:00 AM \u2013 9:00 PM IST",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Personal & Optical Information Collected\nWhen you book an eye test, inquire about eyewear, or place an order with thrumble.opticals, we collect your name, contact details, preferred branch, and (during optometry visits) eye measurements and spectacle/contact lens prescriptions.\n\n## 2. How We Use Your Data\nWe use your information to schedule optometry exams, craft custom lenses in our optical lab, fulfill warranty or repair requests, and provide easy future reorders.\n\n## 3. Protection of Prescription Records\nOptical prescriptions, eye measurements, and customer billing histories are securely archived inside our access-controlled Optical ERP.\n\n## 4. No Third-Party Sale\nWe never sell customer data. Details are shared only with authorized lens laboratories when fabricating specialized custom optics.\n\n## 5. Privacy Contact\nTo request a copy of your prescription or update your inquiry data, write to care@thrumble-opticals.com.",
  "terms_of_service_content": "## 1. Product Catalog & Pricing\nEyewear frames, lenses, and prices listed on this site are synced from thrumble.opticals ERP and include or specify applicable GST as shown at checkout in store.\n\n## 2. Custom Prescription Lenses\nPrescription lenses are custom-edged to your individual optical parameters and frame geometry; once lab processing begins, custom lens orders cannot be cancelled except under our adaptation guarantee.\n\n## 3. Adaptation & Warranty Support\nWe offer a 14-day prescription adaptation check and honor manufacturer warranties against coating peeling or manufacturing defects.\n\n## 4. Eye Examination Notice\nOptometry eye exams screen for refractive accuracy and visual comfort; for medical ocular pathology, our optometrists will refer you to an ophthalmologist.\n\n## 5. Governing Law\nThese terms are governed by the laws of India, subject to the jurisdiction of courts in Hyderabad, Telangana.",
  "footer_description": "Precision optometry, authentic designer eyewear & in-house optical lab powered by thrumble.opticals ERP.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/opticals-erp",
    "twitter": "https://x.com/opticals_erp",
    "instagram": "https://instagram.com/opticals.erp"
  },
  "primary_color": "#18181B",
  "accent_color": "#0891B2"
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
      "default_tax_rate": 12
    },
    {
      "id": 2,
      "name": "Prescription Lenses",
      "slug": "lenses",
      "type": "lens",
      "default_tax_rate": 12
    },
    {
      "id": 3,
      "name": "Contact Lenses",
      "slug": "contact-lenses",
      "type": "contact_lens",
      "default_tax_rate": 12
    },
    {
      "id": 4,
      "name": "Polarized Sunglasses",
      "slug": "sunglasses",
      "type": "sunglass",
      "default_tax_rate": 18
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
      "mrp": 11500,
      "selling_price": 9800,
      "tax_rate": 12,
      "model_no": "ST-5521"
    },
    {
      "id": 2,
      "brand_id": 1,
      "category_id": 1,
      "name": "Heritage Tortoise Acetate Clubframe",
      "sku": "OPT-FRM-204",
      "product_type": "frame",
      "mrp": 8900,
      "selling_price": 7650,
      "tax_rate": 12,
      "model_no": "RB-5154"
    },
    {
      "id": 3,
      "brand_id": 3,
      "category_id": 2,
      "name": "Digital BlueGuard 1.67 Thin Anti-Glare Lens Pair",
      "sku": "OPT-LNS-310",
      "product_type": "lens",
      "mrp": 7200,
      "selling_price": 6200,
      "tax_rate": 12,
      "model_no": "ZS-BG167"
    },
    {
      "id": 4,
      "brand_id": 2,
      "category_id": 2,
      "name": "Varilux Freeform Progressive Photochromic Lenses",
      "sku": "OPT-LNS-405",
      "product_type": "lens",
      "mrp": 14800,
      "selling_price": 12900,
      "tax_rate": 12,
      "model_no": "ES-VXP"
    },
    {
      "id": 5,
      "brand_id": 6,
      "category_id": 3,
      "name": "Oasys Hydraluxe Daily Breathable (30 Pack)",
      "sku": "OPT-CL-512",
      "product_type": "contact_lens",
      "mrp": 2800,
      "selling_price": 2450,
      "tax_rate": 12,
      "model_no": "ACV-30D"
    },
    {
      "id": 6,
      "brand_id": 4,
      "category_id": 4,
      "name": "Holbrook Prizm Polarized Performance Sunglasses",
      "sku": "OPT-SUN-602",
      "product_type": "sunglass",
      "mrp": 12400,
      "selling_price": 10900,
      "tax_rate": 18,
      "model_no": "OO-9102"
    }
  ],
  "branches": [
    {
      "id": 1,
      "name": "Jubilee Hills Flagship & Lab",
      "code": "HYD-JH",
      "city": "Hyderabad",
      "state": "Telangana",
      "phone": "+91 40 2354 6700",
      "has_lab": true,
      "is_headquarters": true
    },
    {
      "id": 2,
      "name": "Banjara Hills Vision Studio",
      "code": "HYD-BH",
      "city": "Hyderabad",
      "state": "Telangana",
      "phone": "+91 40 2354 6705",
      "has_lab": true,
      "is_headquarters": false
    },
    {
      "id": 3,
      "name": "Gachibowli Tech Park Clinic",
      "code": "HYD-GB",
      "city": "Hyderabad",
      "state": "Telangana",
      "phone": "+91 40 2354 6710",
      "has_lab": false,
      "is_headquarters": false
    }
  ]
};
