import type { Locale } from "./i18n";

type Text = Record<Locale, string>;

export type Job = {
  id: string;
  title: Text;
  work: Text;
  needs: Text;
  /** Gross monthly pay in taka, lowest and highest. */
  salary: [number, number];
  /**
   * Legal minimum gross pay for the matching grade in city areas: the highest
   * across automatic, semi-automatic and manual bakeries. From the Bangladesh
   * Gazette of 26 January 2026 (bakery, biscuit and confectionery sector).
   * Not shown on the page. Keep `salary[0]` at or above it. Left out when the
   * gazette has no matching grade.
   */
  legalMinimum?: number;
};

export type JobGroup = { id: string; title: Text; jobs: Job[] };

export const jobGroups: JobGroup[] = [
  {
    id: "office",
    title: { en: "Office and business", bn: "অফিস ও ব্যবসা" },
    jobs: [
      {
        id: "accountant",
        title: { en: "Accountant", bn: "হিসাবরক্ষক" },
        work: {
          en: "Keep the books, prepare monthly accounts and handle VAT and tax records.",
          bn: "হিসাবের খাতা রাখা, মাসিক হিসাব তৈরি এবং ভ্যাট ও ট্যাক্সের রেকর্ড সামলানো।",
        },
        needs: {
          en: "Degree in accounting or finance, and 3 years of experience",
          bn: "হিসাববিজ্ঞান বা ফাইন্যান্সে ডিগ্রি এবং ৩ বছরের অভিজ্ঞতা",
        },
        salary: [28000, 40000],
        legalMinimum: 23910,
      },
      {
        id: "assistant-accountant",
        title: { en: "Assistant accountant", bn: "সহকারী হিসাবরক্ষক" },
        work: {
          en: "Record daily sales and expenses, check bills and match payments.",
          bn: "প্রতিদিনের বিক্রি ও খরচ লেখা, বিল যাচাই এবং লেনদেন মেলানো।",
        },
        needs: {
          en: "Degree in accounting or business, and good Excel skills",
          bn: "হিসাববিজ্ঞান বা ব্যবসায় শিক্ষায় ডিগ্রি এবং এক্সেলে দক্ষতা",
        },
        salary: [20000, 26000],
        legalMinimum: 19950,
      },
      {
        id: "payroll-officer",
        title: { en: "Payroll officer", bn: "পেরোল অফিসার" },
        work: {
          en: "Prepare monthly pay from attendance and overtime, and answer staff questions about it.",
          bn: "হাজিরা ও ওভারটাইম দেখে মাসিক বেতন তৈরি এবং বেতন নিয়ে কর্মীদের প্রশ্নের উত্তর দেওয়া।",
        },
        needs: {
          en: "Degree in business, 2 years in payroll or HR, and good Excel skills",
          bn: "ব্যবসায় শিক্ষায় ডিগ্রি, পেরোল বা এইচআরে ২ বছরের অভিজ্ঞতা এবং এক্সেলে দক্ষতা",
        },
        salary: [25000, 35000],
      },
      {
        id: "bi-analyst",
        title: { en: "Business intelligence analyst", bn: "বিজনেস ইন্টেলিজেন্স অ্যানালিস্ট" },
        work: {
          en: "Turn sales, stock and production data into clear reports that help us plan.",
          bn: "বিক্রি, মজুত ও উৎপাদনের তথ্য থেকে পরিকল্পনার জন্য সহজ রিপোর্ট তৈরি করা।",
        },
        needs: {
          en: "2 years in data or reporting, with Excel, SQL and Power BI or similar",
          bn: "ডেটা বা রিপোর্টিংয়ে ২ বছরের অভিজ্ঞতা এবং এক্সেল, এসকিউএল ও পাওয়ার বিআই বা এ ধরনের টুলে দক্ষতা",
        },
        salary: [35000, 55000],
      },
      {
        id: "area-sales-manager",
        title: { en: "Area sales manager", bn: "এরিয়া সেলস ম্যানেজার" },
        work: {
          en: "Lead the sales representatives in your area, set targets and look after key shops and dealers.",
          bn: "এলাকার বিক্রয় প্রতিনিধিদের পরিচালনা, লক্ষ্য ঠিক করা এবং বড় দোকান ও ডিলারদের সঙ্গে সম্পর্ক রাখা।",
        },
        needs: {
          en: "Degree, and 5 years in food or consumer goods sales",
          bn: "ডিগ্রি এবং খাদ্য বা ভোগ্যপণ্য বিক্রিতে ৫ বছরের অভিজ্ঞতা",
        },
        salary: [40000, 55000],
      },
      {
        id: "export-sales-executive",
        title: { en: "Export sales executive", bn: "এক্সপোর্ট সেলস এক্সিকিউটিভ" },
        work: {
          en: "Find buyers abroad, answer export enquiries and follow orders through to shipment.",
          bn: "বিদেশে ক্রেতা খোঁজা, রপ্তানির প্রশ্নের উত্তর দেওয়া এবং অর্ডার থেকে জাহাজীকরণ পর্যন্ত দেখাশোনা করা।",
        },
        needs: {
          en: "Degree, good written and spoken English, and 2 years in export or business sales",
          bn: "ডিগ্রি, ইংরেজি লেখা ও বলায় দক্ষতা এবং রপ্তানি বা বাণিজ্যিক বিক্রয়ে ২ বছরের অভিজ্ঞতা",
        },
        salary: [30000, 45000],
      },
    ],
  },
  {
    id: "bakery",
    title: { en: "Bakery and shops", bn: "বেকারি ও দোকান" },
    jobs: [
      {
        id: "baker",
        title: { en: "Baker, bread and biscuits", bn: "ব্রেড ও বিস্কুট কারিগর" },
        work: {
          en: "Prepare dough, then shape and bake bread, toast, biscuits and cookies.",
          bn: "খামির তৈরি এবং ব্রেড, টোস্ট, বিস্কুট ও কুকিজ গড়া ও বেক করা।",
        },
        needs: {
          en: "2 years or more of baking experience",
          bn: "বেকিংয়ে অন্তত ২ বছরের অভিজ্ঞতা",
        },
        salary: [22000, 28000],
        legalMinimum: 21600,
      },
      {
        id: "quality-officer",
        title: { en: "Quality control officer", bn: "কোয়ালিটি কন্ট্রোল অফিসার" },
        work: {
          en: "Check ingredients, batches and packaging, and keep quality records.",
          bn: "উপকরণ, উৎপাদিত পণ্য ও প্যাকেজিং যাচাই এবং মানের রেকর্ড রাখা।",
        },
        needs: {
          en: "Degree or diploma in food technology, chemistry or similar",
          bn: "ফুড টেকনোলজি, রসায়ন বা কাছাকাছি বিষয়ে ডিগ্রি বা ডিপ্লোমা",
        },
        salary: [25000, 35000],
        legalMinimum: 19950,
      },
      {
        id: "shop-sales",
        title: { en: "Shop salesperson", bn: "দোকানের বিক্রয়কর্মী" },
        work: {
          en: "Serve customers, take payments and keep the shelves full and tidy.",
          bn: "ক্রেতাদের সেবা দেওয়া, টাকা নেওয়া এবং তাক ভরা ও গোছানো রাখা।",
        },
        needs: {
          en: "SSC or above, and good with customers",
          bn: "এসএসসি বা তার বেশি এবং ক্রেতাদের সঙ্গে ভালো ব্যবহার",
        },
        salary: [17000, 22000],
        legalMinimum: 16320,
      },
      {
        id: "delivery-driver",
        title: { en: "Delivery driver", bn: "ডেলিভারি ড্রাইভার" },
        work: {
          en: "Deliver fresh stock to shops on time and look after the vehicle.",
          bn: "সময়মতো দোকানে তাজা পণ্য পৌঁছে দেওয়া এবং গাড়ির যত্ন নেওয়া।",
        },
        needs: {
          en: "Valid driving licence and 2 years of driving in Dhaka",
          bn: "বৈধ ড্রাইভিং লাইসেন্স এবং ঢাকায় গাড়ি চালানোর ২ বছরের অভিজ্ঞতা",
        },
        salary: [20000, 26000],
        legalMinimum: 19950,
      },
    ],
  },
];

const numbers = {
  en: new Intl.NumberFormat("en-IN"),
  bn: new Intl.NumberFormat("bn-BD"),
};

export function formatSalary(lang: Locale, [low, high]: Job["salary"]) {
  const range = `${numbers[lang].format(low)} – ${numbers[lang].format(high)}`;
  return lang === "en" ? `Tk ${range}` : `${range} টাকা`;
}
