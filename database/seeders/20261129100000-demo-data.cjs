"use strict";

const { randomUUID } = require("node:crypto");

const now = new Date();
const stamp = { created_at: now, updated_at: now };

module.exports = {
  async up(q) {
    // ---- Reference data ----
    const districts = [
      "Kathmandu",
      "Lalitpur",
      "Bhaktapur",
      "Pokhara",
      "Biratnagar",
    ].map((name) => ({
      id: randomUUID(),
      name,
      ...stamp,
    }));
    const industries = [
      "Information Technology",
      "Banking & Finance",
      "Education",
      "Healthcare",
      "Marketing",
    ].map((name) => ({
      id: randomUUID(),
      name,
      ...stamp,
    }));
    const skills = [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "UI/UX Design",
      "Communication",
      "SEO",
    ].map((name) => ({
      id: randomUUID(),
      name,
      ...stamp,
    }));

    const itCategory = {
      id: randomUUID(),
      name: "IT & Software",
      parent_id: null,
      ...stamp,
    };
    const categories = [
      itCategory,
      {
        id: randomUUID(),
        name: "Frontend Development",
        parent_id: itCategory.id,
        ...stamp,
      },
      {
        id: randomUUID(),
        name: "Backend Development",
        parent_id: itCategory.id,
        ...stamp,
      },
      { id: randomUUID(), name: "Design", parent_id: null, ...stamp },
      {
        id: randomUUID(),
        name: "Marketing & Sales",
        parent_id: null,
        ...stamp,
      },
    ];

    await q.bulkInsert("districts", districts);
    await q.bulkInsert("industries", industries);
    await q.bulkInsert("skills", skills);
    await q.bulkInsert("job_categories", categories);

    // ---- Permissions and roles ----
    const permissionKeys = [
      "manage_platform_settings",
      "manage_users",
      "manage_roles",
      "manage_permissions",
      "verify_companies",
    ];
    const permissions = permissionKeys.map((permission_key) => ({
      id: randomUUID(),
      permission_key,
      ...stamp,
    }));
    const roles = ["platform_admin", "job_seeker", "company_owner"].map(
      (role_name) => ({
        id: randomUUID(),
        role_name,
        is_system: true,
        company_id: null,
        ...stamp,
      }),
    );
    await q.bulkInsert("permissions", permissions);
    await q.bulkInsert("roles", roles);

    // ---- A demo company and jobs ----
    const company = {
      id: randomUUID(),
      name: "Broadway Infosys",
      slug: "broadway-infosys",
      description: "IT training and software company based in Kathmandu.",
      website: "https://broadwayinfosys.com",
      industry_id: industries[0].id,
      district_id: districts[0].id,
      verification_status: "verified",
      ...stamp,
    };
    await q.bulkInsert("companies", [company]);

    const jobs = [
      {
        id: randomUUID(),
        company_id: company.id,
        category_id: categories[1].id,
        district_id: districts[0].id,
        title: "Frontend Developer (React)",
        slug: "frontend-developer-react",
        employment_type: "full_time",
        job_level: "mid",
        education_level: "bachelor",
        summary: "Build modern interfaces with React and Next.js.",
        description:
          "We are looking for a React developer to join our product team.",
        responsibilities:
          "Build UI components\nIntegrate REST APIs\nWrite clean, tested code",
        requirements:
          "2+ years with React\nTypeScript experience\nGood communication",
        vacancies: 2,
        salary_min: 50000,
        salary_max: 80000,
        salary_negotiable: false,
        deadline: new Date(Date.now() + 30 * 86400000),
        status: "published",
        published_at: now,
        ...stamp,
      },
      {
        id: randomUUID(),
        company_id: company.id,
        category_id: categories[2].id,
        district_id: districts[0].id,
        title: "Backend Developer (Node.js)",
        slug: "backend-developer-nodejs",
        employment_type: "full_time",
        job_level: "senior",
        education_level: "bachelor",
        summary: "Design and build REST APIs with Node.js and PostgreSQL.",
        description: "Own our API layer and database design.",
        responsibilities:
          "Design APIs\nOptimise SQL queries\nMentor junior developers",
        requirements: "4+ years Node.js\nPostgreSQL\nREST API design",
        vacancies: 1,
        salary_min: 90000,
        salary_max: 140000,
        salary_negotiable: true,
        deadline: new Date(Date.now() + 20 * 86400000),
        status: "published",
        published_at: now,
        ...stamp,
      },
      {
        id: randomUUID(),
        company_id: company.id,
        category_id: categories[3].id,
        district_id: districts[1].id,
        title: "UI/UX Design Intern",
        slug: "ui-ux-design-intern",
        employment_type: "internship",
        job_level: "entry",
        education_level: "see",
        summary: "Learn product design alongside our design team.",
        description: "A 3-month paid internship for aspiring designers.",
        responsibilities: "Create wireframes\nAssist with prototypes",
        requirements: "Basic Figma knowledge\nEager to learn",
        vacancies: 3,
        salary_min: 15000,
        salary_max: 20000,
        salary_negotiable: false,
        deadline: new Date(Date.now() + 14 * 86400000),
        status: "published",
        published_at: now,
        ...stamp,
      },
      {
        id: randomUUID(),
        company_id: company.id,
        category_id: categories[4].id,
        district_id: districts[0].id,
        title: "Digital Marketing Executive (Draft)",
        slug: "digital-marketing-executive",
        employment_type: "full_time",
        job_level: "mid",
        description:
          "This job is a draft and must NOT appear on the public site.",
        vacancies: 1,
        salary_negotiable:false,
        status: "draft",
        ...stamp,
      },
    ];
    await q.bulkInsert("jobs", jobs);

    // ---- Link skills to jobs ----
    const skillId = (name) => skills.find((s) => s.name === name).id;
    await q.bulkInsert("job_skills", [
      { job_id: jobs[0].id, skill_id: skillId("React") },
      { job_id: jobs[0].id, skill_id: skillId("Next.js") },
      { job_id: jobs[0].id, skill_id: skillId("TypeScript") },
      { job_id: jobs[1].id, skill_id: skillId("Node.js") },
      { job_id: jobs[1].id, skill_id: skillId("PostgreSQL") },
      { job_id: jobs[2].id, skill_id: skillId("UI/UX Design") },
    ]);
  },

  async down(q) {
    // Delete in reverse dependency order
    await q.bulkDelete("job_skills", null, {});
    await q.bulkDelete("jobs", null, {});
    await q.bulkDelete("companies", null, {});
    await q.bulkDelete("roles", null, {});
    await q.bulkDelete("permissions", null, {});
    await q.bulkDelete("job_categories", null, {});
    await q.bulkDelete("skills", null, {});
    await q.bulkDelete("industries", null, {});
    await q.bulkDelete("districts", null, {});
  },
};
