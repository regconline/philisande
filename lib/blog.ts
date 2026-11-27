/**
 * Health education articles.
 * General information only — never individual medical advice.
 * Each article should be reviewed and approved by Dr T.G. Dlamini before publication.
 */

export type BlogCategory = "Chronic Conditions" | "Family Health" | "Prevention" | "Patient Guides";

export type BlogSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  callout?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string; // ISO
  readingMinutes: number;
  cover: { icon: "HeartPulse" | "Droplet" | "Thermometer" | "ShieldCheck" | "ClipboardList" | "FileText"; tone: "navy" | "medical" | "teal" };
  coverAlt: string;
  sections: BlogSection[];
};

export const categories: BlogCategory[] = ["Chronic Conditions", "Family Health", "Prevention", "Patient Guides"];

export const posts: BlogPost[] = [
  {
    slug: "understanding-high-blood-pressure",
    title: "Understanding High Blood Pressure: The Silent Condition",
    excerpt:
      "High blood pressure often has no symptoms, which is why regular checks matter. Learn what the numbers mean and which everyday habits can help.",
    category: "Chronic Conditions",
    date: "2026-11-20",
    readingMinutes: 5,
    cover: { icon: "HeartPulse", tone: "navy" },
    coverAlt: "Illustration of a heart with a pulse line representing blood pressure health",
    sections: [
      {
        paragraphs: [
          "High blood pressure (hypertension) is one of the most common long-term health conditions in South Africa. Because it usually causes no symptoms, many people only find out they have it during a routine check — or after a complication such as a stroke or heart problem.",
        ],
      },
      {
        heading: "What do the numbers mean?",
        paragraphs: [
          "A blood pressure reading has two numbers. The top (systolic) number is the pressure when your heart beats, and the bottom (diastolic) number is the pressure when your heart rests between beats.",
          "A reading of 140/90 mmHg or higher, confirmed on more than one occasion, is generally considered high. Your doctor will interpret your readings in the context of your overall health — a single high reading does not necessarily mean you have hypertension.",
        ],
      },
      {
        heading: "Everyday habits that help",
        list: [
          "Reduce salt — watch out for stock cubes, processed meats and salty snacks.",
          "Stay active, for example by walking briskly for 30 minutes on most days.",
          "Limit alcohol and avoid smoking.",
          "Eat plenty of vegetables, fruit and whole grains.",
          "Take prescribed medication every day, even when you feel well.",
        ],
      },
      {
        heading: "When to seek help urgently",
        callout:
          "Seek emergency care immediately if you experience chest pain, sudden weakness or numbness on one side of the body, difficulty speaking, a sudden severe headache or sudden changes in vision.",
      },
      {
        paragraphs: [
          "If you have not had your blood pressure checked recently, or you are unsure whether your treatment is working, book a consultation so the doctor can assess you properly.",
        ],
      },
    ],
  },
  {
    slug: "type-2-diabetes-warning-signs",
    title: "Type 2 Diabetes: Warning Signs You Should Not Ignore",
    excerpt:
      "Type 2 diabetes can develop slowly over years. Knowing the early signs and risk factors helps you get tested sooner.",
    category: "Chronic Conditions",
    date: "2026-11-12",
    readingMinutes: 4,
    cover: { icon: "Droplet", tone: "medical" },
    coverAlt: "Illustration of a droplet representing blood glucose testing",
    sections: [
      {
        paragraphs: [
          "Type 2 diabetes happens when the body cannot use insulin properly, causing blood sugar (glucose) levels to rise. Over time, high blood sugar can damage the eyes, kidneys, nerves, heart and blood vessels.",
        ],
      },
      {
        heading: "Common warning signs",
        list: [
          "Feeling very thirsty and passing urine more often",
          "Tiredness and low energy",
          "Blurred vision",
          "Cuts or sores that heal slowly",
          "Frequent infections, such as skin or urinary infections",
          "Tingling or numbness in the hands or feet",
        ],
      },
      {
        heading: "Who is at higher risk?",
        paragraphs: [
          "Your risk is higher if you are overweight, physically inactive, have a family history of diabetes, have high blood pressure, or had diabetes during pregnancy. Many people have no symptoms at all, which is why screening is valuable.",
        ],
      },
      {
        heading: "Getting tested",
        paragraphs: [
          "A simple blood glucose test can be the first step. If your result is raised, your doctor may recommend further tests to confirm the diagnosis and discuss a management plan with you.",
        ],
        callout:
          "Never stop or change diabetes medication without speaking to your doctor first.",
      },
    ],
  },
  {
    slug: "fever-in-children-when-to-see-a-doctor",
    title: "Fever in Children: When Should You See a Doctor?",
    excerpt:
      "Most fevers in children are caused by minor infections, but some signs mean your child should be seen urgently. Here is what parents should watch for.",
    category: "Family Health",
    date: "2026-11-03",
    readingMinutes: 5,
    cover: { icon: "Thermometer", tone: "teal" },
    coverAlt: "Illustration of a thermometer representing fever in children",
    sections: [
      {
        paragraphs: [
          "A fever is the body’s natural response to infection. In children, a temperature of 38°C or higher is usually considered a fever. Most fevers settle within a few days, but it is important to know the warning signs.",
        ],
      },
      {
        heading: "Seek medical care urgently if your child:",
        list: [
          "Is younger than 3 months and has a temperature of 38°C or higher",
          "Is unusually drowsy, floppy or difficult to wake",
          "Has difficulty breathing or is breathing very fast",
          "Has a rash that does not fade when pressed with a glass",
          "Has a seizure (convulsion)",
          "Is not drinking, has very few wet nappies or shows signs of dehydration",
          "Has a stiff neck or a severe headache",
        ],
      },
      {
        heading: "Caring for a child with a mild fever",
        list: [
          "Offer fluids frequently.",
          "Dress your child in light clothing.",
          "Let your child rest and check on them regularly, including during the night.",
          "Use fever medication only as directed on the package or by a healthcare professional, using the correct dose for your child’s age and weight.",
        ],
      },
      {
        paragraphs: [
          "Trust your instincts. If you are worried about your child, or the fever lasts more than 48 hours, contact the practice or seek care.",
        ],
      },
    ],
  },
  {
    slug: "protecting-your-family-during-flu-season",
    title: "Protecting Your Family During Flu Season",
    excerpt:
      "Influenza spreads quickly in the colder months. Simple prevention steps — including the annual flu vaccine — can protect those most at risk.",
    category: "Prevention",
    date: "2026-10-24",
    readingMinutes: 4,
    cover: { icon: "ShieldCheck", tone: "medical" },
    coverAlt: "Illustration of a shield with a tick representing flu prevention",
    sections: [
      {
        paragraphs: [
          "Influenza (flu) is more than a bad cold. It can cause high fever, body aches and exhaustion, and can lead to serious complications in some people.",
        ],
      },
      {
        heading: "Who is most at risk?",
        list: [
          "Adults aged 65 and older",
          "Pregnant women",
          "People living with chronic conditions such as diabetes, heart disease, lung disease or HIV",
          "Young children",
        ],
      },
      {
        heading: "Simple ways to reduce the spread",
        list: [
          "Get the flu vaccine every year, ideally before winter.",
          "Wash your hands regularly with soap and water.",
          "Cover coughs and sneezes with a tissue or your elbow.",
          "Stay at home when you are sick.",
          "Keep rooms well ventilated where possible.",
        ],
      },
      {
        paragraphs: [
          "Speak to the doctor about whether the flu vaccine is right for you and your family.",
        ],
      },
    ],
  },
  {
    slug: "why-regular-health-checks-matter",
    title: "Why Regular Health Checks Matter — Even When You Feel Well",
    excerpt:
      "Many serious conditions start quietly. A routine check-up is a simple way to catch problems early, when they are easier to manage.",
    category: "Prevention",
    date: "2026-10-15",
    readingMinutes: 3,
    cover: { icon: "ClipboardList", tone: "navy" },
    coverAlt: "Illustration of a clipboard checklist representing a routine health check",
    sections: [
      {
        paragraphs: [
          "Feeling well does not always mean everything is fine. Conditions such as high blood pressure, diabetes and high cholesterol often cause no symptoms in their early stages.",
        ],
      },
      {
        heading: "What a check-up may include",
        list: [
          "Blood pressure measurement",
          "Blood glucose testing",
          "Weight and body mass index (BMI)",
          "A review of your family history and lifestyle",
          "Age-appropriate screening advice",
        ],
      },
      {
        heading: "How often?",
        paragraphs: [
          "How often you need a check-up depends on your age, health and risk factors. Your doctor can advise a schedule that suits you.",
        ],
      },
    ],
  },
  {
    slug: "medical-certificates-what-you-need-to-know",
    title: "Medical Certificates: What Patients Need to Know",
    excerpt:
      "When do you need a sick note, and what should it contain? A short guide for employees and parents.",
    category: "Patient Guides",
    date: "2026-10-06",
    readingMinutes: 3,
    cover: { icon: "FileText", tone: "teal" },
    coverAlt: "Illustration of a document representing a medical certificate",
    sections: [
      {
        paragraphs: [
          "A medical certificate confirms that a registered practitioner examined you and found you unfit for work or school for a period of time.",
        ],
      },
      {
        heading: "When might an employer ask for one?",
        paragraphs: [
          "Under South Africa’s Basic Conditions of Employment Act, an employer may ask for a medical certificate if you are absent for more than two consecutive days, or on more than two occasions in an eight-week period. Your employer’s own policy may provide more detail.",
        ],
      },
      {
        heading: "What a valid certificate includes",
        list: [
          "The practitioner’s name, practice details and HPCSA registration number",
          "Your name and the date of the consultation",
          "The period for which you are unfit for duty",
          "The practitioner’s signature",
        ],
        callout:
          "A certificate can only be issued after a consultation. Your diagnosis is confidential and is only included with your consent.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getRelated(post: BlogPost, count = 3) {
  const same = posts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const others = posts.filter((p) => p.slug !== post.slug && p.category !== post.category);
  return [...same, ...others].slice(0, count);
}

export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
}
