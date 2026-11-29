"use strict";

const id = (S) => ({
  type: S.UUID,
  primaryKey: true,
  defaultValue: S.literal("gen_random_uuid()"),
});
const timestamps = (S) => ({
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

module.exports = {
  async up(q, S) {
    await q.createTable("districts", {
      id: id(S),
      name: { type: S.STRING, allowNull: false },
      province: { type: S.STRING },
      ...timestamps(S),
    });
    await q.sequelize.query(
      "CREATE UNIQUE INDEX districts_name_unique ON districts (LOWER(name))",
    );

    await q.createTable("industries", {
      id: id(S),
      name: { type: S.STRING, allowNull: false },
      ...timestamps(S),
    });
    await q.sequelize.query(
      "CREATE UNIQUE INDEX industries_name_unique ON industries (LOWER(name))",
    );

    await q.createTable("job_categories", {
      id: id(S),
      name: { type: S.STRING, allowNull: false },
      parent_id: {
        type: S.UUID,
        allowNull: true,
        references: { model: "job_categories", key: "id" },
        onDelete: "SET NULL",
      },
      ...timestamps(S),
    });
    // Sibling categories (same parent) must have unique names
    await q.sequelize.query(
      "CREATE UNIQUE INDEX job_categories_sibling_unique ON job_categories (COALESCE(parent_id, '00000000-0000-0000-0000-000000000000'::uuid), LOWER(name))",
    );

    await q.createTable("skills", {
      id: id(S),
      name: { type: S.STRING, allowNull: false },
      ...timestamps(S),
    });
    await q.sequelize.query(
      "CREATE UNIQUE INDEX skills_name_unique ON skills (LOWER(name))",
    );
  },

  async down(q) {
    await q.dropTable("skills");
    await q.dropTable("job_categories");
    await q.dropTable("industries");
    await q.dropTable("districts");
  },
};
