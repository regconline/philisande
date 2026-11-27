/**
 * Services list.
 * `confirmed: true`  -> published as a confirmed practice service.
 * `confirmed: false` -> shown with a visible "Awaiting confirmation" label.
 * Flip to true (or delete the entry) once Dr Dlamini confirms the service list.
 */

export type ServiceIcon =
  | "Stethoscope"
  | "FileText"
  | "HeartPulse"
  | "Baby"
  | "Activity"
  | "Syringe"
  | "ShieldPlus"
  | "Users";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIcon;
  summary: string;
  description: string;
  confirmed: boolean;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "general-consultations",
    title: "General Consultations",
    icon: "Stethoscope",
    summary: "Assessment and treatment of everyday illnesses for adults and children.",
    description:
      "Consultations with Dr T.G. Dlamini, a registered medical practitioner, for acute illnesses such as colds and flu, infections, minor injuries and general health concerns, with referral to specialists or hospital when needed.",
    confirmed: true,
    featured: true,
  },
  {
    slug: "medical-certificates",
    title: "Medical Certificates",
    icon: "FileText",
    summary: "Sick notes issued following a clinical consultation.",
    description:
      "Where clinically appropriate, a medical certificate for work or school can be issued after you have been examined by the doctor. Certificates cannot be issued without a consultation.",
    confirmed: true,
    featured: true,
  },
  {
    slug: "chronic-condition-management",
    title: "Chronic Condition Management",
    icon: "HeartPulse",
    summary: "Ongoing monitoring for conditions such as hypertension and diabetes.",
    description:
      "Regular check-ups, medication reviews and monitoring for long-term conditions, helping patients stay on track with their treatment plans.",
    confirmed: false,
    featured: true,
  },
  {
    slug: "health-screening",
    title: "Health Screening & Check-ups",
    icon: "Activity",
    summary: "Routine checks for blood pressure, blood glucose and general wellness.",
    description:
      "Preventive health checks that help detect common conditions early, including blood pressure, blood glucose and weight checks, with advice on next steps.",
    confirmed: false,
    featured: true,
  },
  {
    slug: "family-and-child-health",
    title: "Family & Child Health",
    icon: "Baby",
    summary: "Care for children and families at every stage of life.",
    description:
      "Assessment of common childhood illnesses and general family health care, with guidance for parents and caregivers.",
    confirmed: false,
  },
  {
    slug: "womens-health",
    title: "Women’s Health & Family Planning",
    icon: "Users",
    summary: "Contraception advice and general women’s health care.",
    description:
      "Confidential consultations on contraception, family planning and general women’s health concerns.",
    confirmed: false,
  },
  {
    slug: "minor-procedures",
    title: "Minor Procedures",
    icon: "Syringe",
    summary: "Wound care, dressings and other minor in-room procedures.",
    description:
      "Minor procedures that can be safely performed in the consulting room, such as wound cleaning, dressings and suture removal.",
    confirmed: false,
  },
  {
    slug: "medical-aid-and-cash",
    title: "Medical Aid & Private Patients",
    icon: "ShieldPlus",
    summary: "Information on accepted medical aids and payment options.",
    description:
      "Details of accepted medical aid schemes and private (cash) consultation options will be published once confirmed by the practice.",
    confirmed: false,
  },
];

export const featuredServices = services.filter((s) => s.featured);
