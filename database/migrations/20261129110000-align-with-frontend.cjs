"use strict";

// [slug, label] — identical to the options in the portal's lib/constants/job-filters.ts
const INDUSTRIES = [
  ["accounting-finance", "Accounting/Finance"],
  ["administration-development", "Administration/Development"],
  ["banking-insurance", "Banking/Insurance"],
  ["commercial-calculus", "Commercial/Calculus"],
  ["creative-designing-graphics", "Creative/Designing/Graphics"],
  ["counselor-advisor", "Counselor/Advisor"],
  ["fashion-designing", "Fashion Designing"],
  ["healthcare-medical-pharma", "Health Care/Medical/Pharma"],
  ["hospitality-management", "Hospitality Management"],
  ["human-resource-organization", "Human Resource/Organization"],
  ["it-telecom-services", "IT & Telecom Services"],
  ["marketing-customer-service", "Marketing/Customer Service"],
  ["education-teaching", "Education/Teaching"],
  ["engineering-construction", "Engineering/Construction"],
  ["legal-compliance", "Legal/Compliance"],
  ["media-journalism", "Media/Journalism"],
  ["sales-business-development", "Sales/Business Development"],
  ["transportation-logistics", "Transportation/Logistics"],
];

// Demo industries created by the first seeder -> the slug they become
const RENAMES = [
  ["Information Technology", "it-telecom-services"],
  ["Banking & Finance", "banking-insurance"],
  ["Education", "education-teaching"],
  ["Healthcare", "healthcare-medical-pharma"],
  ["Marketing", "marketing-customer-service"],
];

module.exports = {
  async up(q, S) {
    await q.addColumn("industries", "slug", {
      type: S.STRING,
      allowNull: true,
    });

    const labelOf = (slug) => INDUSTRIES.find(([s]) => s === slug)[1];

    // 1. Rename the demo industries (keeps their ids, so existing companies stay linked)
    for (const [oldName, slug] of RENAMES) {
      await q.sequelize.query(
        "UPDATE industries SET name = :name, slug = :slug WHERE name = :oldName",
        {
          replacements: { name: labelOf(slug), slug, oldName },
        },
      );
    }

    // 2. Insert the rest (skips any slug that already exists)
    for (const [slug, name] of INDUSTRIES) {
      await q.sequelize.query(
        "INSERT INTO industries (id, name, slug) SELECT gen_random_uuid(), :name, :slug WHERE NOT EXISTS (SELECT 1 FROM industries WHERE slug = :slug)",
        { replacements: { name, slug } },
      );
    }

    // 3. Safety net for any other row, then lock the column down
    await q.sequelize.query(
      "UPDATE industries SET slug = LOWER(REGEXP_REPLACE(name, '[^a-zA-Z0-9]+', '-', 'g')) WHERE slug IS NULL",
    );
    await q.changeColumn("industries", "slug", {
      type: S.STRING,
      allowNull: false,
    });
    await q.addIndex("industries", ["slug"], {
      unique: true,
      name: "industries_slug_unique",
    });

    // 4. Education values now use the portal's filter ids
    await q.sequelize.query(
      "UPDATE jobs SET education_level = 'bachelors-graduate' WHERE education_level = 'bachelor'",
    );
    await q.sequelize.query(
      "UPDATE jobs SET education_level = 'undergraduate-freshers' WHERE education_level = 'see'",
    );
  },

  async down(q) {
    await q.removeIndex("industries", "industries_slug_unique");
    await q.removeColumn("industries", "slug");
    // Renamed industries and converted education values are not reverted
  },
};
