"use strict";

module.exports = {
  async up(q, S) {
    await q.createTable("companies", {
      id: {
        type: S.UUID,
        primaryKey: true,
        defaultValue: S.literal("gen_random_uuid()"),
      },
      name: { type: S.STRING, allowNull: false },
      slug: { type: S.STRING, allowNull: false, unique: true },
      description: { type: S.TEXT },
      website: { type: S.STRING },
      logo_path: { type: S.STRING },
      address: { type: S.STRING },
      industry_id: {
        type: S.UUID,
        references: { model: "industries", key: "id" },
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
      verification_status: {
        type: S.STRING,
        allowNull: false,
        defaultValue: "pending",
      },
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

    await q.addConstraint("companies", {
      fields: ["verification_status"],
      type: "check",
      name: "companies_verification_status_check",
      where: { verification_status: ["pending", "verified", "rejected"] },
    });
  },

  async down(q) {
    await q.dropTable("companies");
  },
};
