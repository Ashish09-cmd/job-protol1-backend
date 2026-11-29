"use strict";

module.exports = {
  async up(q, S) {
    await q.createTable("jobs", {
      id: {
        type: S.UUID,
        primaryKey: true,
        defaultValue: S.literal("gen_random_uuid()"),
      },
      company_id: {
        type: S.UUID,
        allowNull: false,
        references: { model: "companies", key: "id" },
        onDelete: "CASCADE",
      },
      category_id: {
        type: S.UUID,
        references: { model: "job_categories", key: "id" },
        onDelete: "SET NULL",
      },
      district_id: {
        type: S.UUID,
        references: { model: "districts", key: "id" },
        onDelete: "SET NULL",
      },
      created_by_user_id: {
        type: S.UUID,
        references: { model: "users", key: "id" },
        onDelete: "SET NULL",
      },
      title: { type: S.STRING, allowNull: false },
      slug: { type: S.STRING, allowNull: false, unique: true },
      employment_type: { type: S.STRING, allowNull: false }, // full_time, part_time, internship, contract, freelance
      job_level: { type: S.STRING, allowNull: false }, // entry, mid, senior, top
      education_level: { type: S.STRING }, // see, bachelor, master, ...
      summary: { type: S.TEXT },
      description: { type: S.TEXT, allowNull: false },
      responsibilities: { type: S.TEXT },
      requirements: { type: S.TEXT },
      vacancies: { type: S.INTEGER, allowNull: false, defaultValue: 1 },
      salary_min: { type: S.INTEGER },
      salary_max: { type: S.INTEGER },
      salary_negotiable: {
        type: S.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      deadline: { type: S.DATE },
      status: { type: S.STRING, allowNull: false, defaultValue: "draft" },
      published_at: { type: S.DATE },
      created_at: {
        type: S.DATE,
        allowNull: false,
        defaultValue: S.literal("NOW()"),
      },
      updated_at: {
        type: S.DATE,
        allowNull: false,
        defaultValue: S.literal("NOW()"),
      },
    });

    await q.addConstraint("jobs", {
      fields: ["status"],
      type: "check",
      name: "jobs_status_check",
      where: { status: ["draft", "published", "closed"] },
    });
    await q.addConstraint("jobs", {
      fields: ["employment_type"],
      type: "check",
      name: "jobs_employment_type_check",
      where: {
        employment_type: [
          "full_time",
          "part_time",
          "internship",
          "contract",
          "freelance",
        ],
      },
    });
    await q.addConstraint("jobs", {
      fields: ["job_level"],
      type: "check",
      name: "jobs_job_level_check",
      where: { job_level: ["entry", "mid", "senior", "top"] },
    });

    // The public job list will filter on status and sort by newest
    await q.addIndex("jobs", ["status", "published_at"], {
      name: "jobs_status_published_idx",
    });
    await q.addIndex("jobs", ["company_id"], { name: "jobs_company_idx" });
    await q.addIndex("jobs", ["category_id"], { name: "jobs_category_idx" });

    await q.createTable("job_skills", {
      job_id: {
        type: S.UUID,
        primaryKey: true,
        references: { model: "jobs", key: "id" },
        onDelete: "CASCADE",
      },
      skill_id: {
        type: S.UUID,
        primaryKey: true,
        references: { model: "skills", key: "id" },
        onDelete: "CASCADE",
      },
    });
  },

  async down(q) {
    await q.dropTable("job_skills");
    await q.dropTable("jobs");
  },
};
   