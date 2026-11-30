"use strict";

const { randomUUID } = require("node:crypto");

const now = new Date();
const stamp = { created_at: now, updated_at: now };
const DAY = 86400000;
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const NEW_CATEGORIES = [
  "Finance & Accounting",
  "Education & Training",
  "Healthcare",
];

const COMPANIES = [
  {
    name: "Code Himalaya",
    industry: "it-telecom-services",
    district: "Lalitpur",
  },
  {
    name: "Helvetas Nepal",
    industry: "human-resource-organization",
    district: "Kathmandu",
  },
  {
    name: "Peakora Tech & Workforce Solutions",
    industry: "it-telecom-services",
    district: "Kathmandu",
  },
  {
    name: "Nabil Finance Co.",
    industry: "banking-insurance",
    district: "Kathmandu",
  },
  {
    name: "Himalayan Learning Hub",
    industry: "education-teaching",
    district: "Lalitpur",
  },
  {
    name: "Medico Care Nepal",
    industry: "healthcare-medical-pharma",
    district: "Kathmandu",
  },
];

// [title, company, category, district, employment_type, job_level, education,
//  salary_min, salary_max, deadline in days, posted days ago, skills, status?]
const JOBS = [
  [
    "UI/UX Designer",
    "Code Himalaya",
    "Design",
    "Lalitpur",
    "full_time",
    "mid",
    "bachelors-graduate",
    60000,
    90000,
    18,
    1,
    ["UI/UX Design", "Communication"],
  ],
  [
    "Senior React Developer",
    "Code Himalaya",
    "Frontend Development",
    "Lalitpur",
    "full_time",
    "senior",
    "bachelors-graduate",
    120000,
    180000,
    25,
    2,
    ["React", "Next.js", "TypeScript"],
  ],
  [
    "Junior Fullstack Developer",
    "Peakora Tech & Workforce Solutions",
    "IT & Software",
    "Kathmandu",
    "full_time",
    "entry",
    "bachelors-graduate",
    35000,
    50000,
    12,
    2,
    ["React", "Node.js", "PostgreSQL"],
  ],
  [
    "Node.js Backend Intern",
    "Code Himalaya",
    "Backend Development",
    "Lalitpur",
    "internship",
    "entry",
    "undergraduate-freshers",
    10000,
    15000,
    9,
    3,
    ["Node.js"],
  ],
  [
    "Graphics Designer & Video Editor",
    "Helvetas Nepal",
    "Design",
    "Kathmandu",
    "contract",
    "mid",
    "diploma-certificate",
    45000,
    65000,
    20,
    3,
    ["UI/UX Design", "Communication"],
  ],
  [
    "Program Officer",
    "Helvetas Nepal",
    "Education & Training",
    "Kathmandu",
    "full_time",
    "mid",
    "masters-phd",
    80000,
    110000,
    23,
    4,
    ["Communication"],
  ],
  [
    "Digital Marketing Specialist",
    "Peakora Tech & Workforce Solutions",
    "Marketing & Sales",
    "Kathmandu",
    "full_time",
    "entry",
    "bachelors-graduate",
    30000,
    45000,
    15,
    4,
    ["SEO", "Communication"],
  ],
  [
    "SEO Intern",
    "Peakora Tech & Workforce Solutions",
    "Marketing & Sales",
    "Bhaktapur",
    "internship",
    "entry",
    "undergraduate-freshers",
    8000,
    12000,
    7,
    5,
    ["SEO"],
  ],
  [
    "Relationship Manager",
    "Nabil Finance Co.",
    "Finance & Accounting",
    "Kathmandu",
    "full_time",
    "mid",
    "bachelors-graduate",
    70000,
    100000,
    22,
    5,
    ["Communication"],
  ],
  [
    "Junior Accountant",
    "Nabil Finance Co.",
    "Finance & Accounting",
    "Pokhara",
    "full_time",
    "entry",
    "diploma-certificate",
    28000,
    38000,
    14,
    6,
    [],
  ],
  [
    "Branch Manager",
    "Nabil Finance Co.",
    "Finance & Accounting",
    "Biratnagar",
    "full_time",
    "top",
    "masters-phd",
    150000,
    220000,
    30,
    6,
    ["Communication"],
  ],
  [
    "Mathematics Teacher",
    "Himalayan Learning Hub",
    "Education & Training",
    "Kathmandu",
    "part_time",
    "mid",
    "bachelors-graduate",
    25000,
    35000,
    16,
    7,
    ["Communication"],
  ],
  [
    "Academic Counselor",
    "Himalayan Learning Hub",
    "Education & Training",
    "Lalitpur",
    "full_time",
    "entry",
    "bachelors-graduate",
    32000,
    42000,
    11,
    7,
    ["Communication"],
  ],
  [
    "Teaching Intern",
    "Himalayan Learning Hub",
    "Education & Training",
    "Bhaktapur",
    "internship",
    "entry",
    "undergraduate-freshers",
    7000,
    10000,
    13,
    8,
    ["Communication"],
  ],
  [
    "Staff Nurse",
    "Medico Care Nepal",
    "Healthcare",
    "Kathmandu",
    "full_time",
    "mid",
    "diploma-certificate",
    40000,
    55000,
    19,
    8,
    [],
  ],
  [
    "Pharmacist",
    "Medico Care Nepal",
    "Healthcare",
    "Pokhara",
    "full_time",
    "mid",
    "bachelors-graduate",
    45000,
    60000,
    21,
    9,
    [],
  ],
  [
    "Healthcare Administrator",
    "Medico Care Nepal",
    "Healthcare",
    "Kathmandu",
    "full_time",
    "senior",
    "masters-phd",
    90000,
    130000,
    28,
    9,
    ["Communication"],
  ],
  [
    "Freelance Content Writer",
    "Peakora Tech & Workforce Solutions",
    "Marketing & Sales",
    "Kathmandu",
    "freelance",
    "entry",
    "undergraduate-freshers",
    null,
    null,
    17,
    10,
    ["SEO", "Communication"],
  ],
  [
    "DevOps Engineer",
    "Code Himalaya",
    "Backend Development",
    "Lalitpur",
    "full_time",
    "senior",
    "bachelors-graduate",
    130000,
    190000,
    24,
    10,
    ["Node.js", "PostgreSQL"],
  ],
  [
    "QA Engineer",
    "Peakora Tech & Workforce Solutions",
    "IT & Software",
    "Kathmandu",
    "contract",
    "mid",
    "bachelors-graduate",
    55000,
    75000,
    26,
    11,
    ["TypeScript"],
  ],
  [
    "Product Designer Intern",
    "Code Himalaya",
    "Design",
    "Lalitpur",
    "internship",
    "entry",
    "undergraduate-freshers",
    12000,
    18000,
    10,
    11,
    ["UI/UX Design"],
  ],
  // Closed: must NOT appear on the public site
  [
    "Sales Executive (Closed)",
    "Peakora Tech & Workforce Solutions",
    "Marketing & Sales",
    "Kathmandu",
    "full_time",
    "entry",
    "bachelors-graduate",
    30000,
    40000,
    -5,
    30,
    [],
    "closed",
  ],
];

const jobSlug = (title) => slugify(title);

module.exports = {
  async up(q) {
    const rows = async (sql) => (await q.sequelize.query(sql))[0];
    const toMap = (list, key) => new Map(list.map((r) => [r[key], r.id]));

    const districts = toMap(
      await rows("SELECT id, name FROM districts"),
      "name",
    );
    const industries = toMap(
      await rows("SELECT id, slug FROM industries"),
      "slug",
    );
    const categories = toMap(
      await rows("SELECT id, name FROM job_categories"),
      "name",
    );
    const skills = toMap(await rows("SELECT id, name FROM skills"), "name");

    // New top-level categories
    const newCategories = NEW_CATEGORIES.filter((n) => !categories.has(n)).map(
      (name) => {
        const id = randomUUID();
        categories.set(name, id);
        return { id, name, parent_id: null, ...stamp };
      },
    );
    if (newCategories.length)
      await q.bulkInsert("job_categories", newCategories);

    // Verified companies
    const companyIds = new Map();
    const companies = COMPANIES.map((c) => {
      const id = randomUUID();
      companyIds.set(c.name, id);
      return {
        id,
        name: c.name,
        slug: slugify(c.name),
        description: `${c.name} is a verified employer on Broadway Jobs.`,
        industry_id: industries.get(c.industry),
        district_id: districts.get(c.district),
        verification_status: "verified",
        ...stamp,
      };
    });
    await q.bulkInsert("companies", companies);

    // Jobs and their skills
    const jobRows = [];
    const jobSkillRows = [];
    for (const [
      title,
      company,
      category,
      district,
      type,
      level,
      education,
      min,
      max,
      deadlineDays,
      postedDaysAgo,
      jobSkills,
      status = "published",
    ] of JOBS) {
      const id = randomUUID();
      const postedAt = new Date(Date.now() - postedDaysAgo * DAY);
      jobRows.push({
        id,
        company_id: companyIds.get(company),
        category_id: categories.get(category),
        district_id: districts.get(district),
        title,
        slug: jobSlug(title),
        employment_type: type,
        job_level: level,
        education_level: education,
        summary: `${title} at ${company}.`,
        description: `${company} is hiring a ${title}. You will work with a friendly team and grow your career with us.`,
        responsibilities:
          "Deliver high-quality work on time\nCollaborate with the team\nShare progress and feedback regularly",
        requirements:
          "Relevant education or experience\nGood communication skills\nWillingness to learn",
        vacancies: 1 + (jobRows.length % 3),
        salary_min: min,
        salary_max: max,
        salary_negotiable: min === null,
        deadline: new Date(Date.now() + deadlineDays * DAY),
        status,
        published_at: postedAt,
        ...stamp,
      });
      for (const name of jobSkills) {
        jobSkillRows.push({ job_id: id, skill_id: skills.get(name) });
      }
    }
    await q.bulkInsert("jobs", jobRows);
    if (jobSkillRows.length) await q.bulkInsert("job_skills", jobSkillRows);
  },

  async down(q) {
    await q.bulkDelete("jobs", { slug: JOBS.map(([title]) => jobSlug(title)) });
    await q.bulkDelete("companies", {
      slug: COMPANIES.map((c) => slugify(c.name)),
    });
    await q.bulkDelete("job_categories", { name: NEW_CATEGORIES });
  },
};
