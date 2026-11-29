"use strict";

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
    await q.createTable("roles", {
      id: {
        type: S.UUID,
        primaryKey: true,
        defaultValue: S.literal("gen_random_uuid()"),
      },
      role_name: { type: S.STRING, allowNull: false },
      description: { type: S.STRING },
      is_system: { type: S.BOOLEAN, allowNull: false, defaultValue: false },
      company_id: {
        type: S.UUID,
        allowNull: true, // null = platform-level role
        references: { model: "companies", key: "id" },
        onDelete: "CASCADE",
      },
      ...timestamps(S),
    });
    // Role names are unique per scope (platform-wide, or per company)
    await q.sequelize.query(
      "CREATE UNIQUE INDEX roles_scope_name_unique ON roles (COALESCE(company_id, '00000000-0000-0000-0000-000000000000'::uuid), LOWER(role_name))",
    );

    await q.createTable("permissions", {
      id: {
        type: S.UUID,
        primaryKey: true,
        defaultValue: S.literal("gen_random_uuid()"),
      },
      permission_key: { type: S.STRING, allowNull: false, unique: true },
      description: { type: S.STRING },
      ...timestamps(S),
    });

    await q.createTable("role_permissions", {
      role_id: {
        type: S.UUID,
        primaryKey: true,
        references: { model: "roles", key: "id" },
        onDelete: "CASCADE",
      },
      permission_id: {
        type: S.UUID,
        primaryKey: true,
        references: { model: "permissions", key: "id" },
        onDelete: "CASCADE",
      },
    });

    await q.createTable("user_roles", {
      user_id: {
        type: S.UUID,
        primaryKey: true,
        references: { model: "users", key: "id" },
        onDelete: "CASCADE",
      },
      role_id: {
        type: S.UUID,
        primaryKey: true,
        references: { model: "roles", key: "id" },
        onDelete: "CASCADE",
      },
    });
  },

  async down(q) {
    await q.dropTable("user_roles");
    await q.dropTable("role_permissions");
    await q.dropTable("permissions");
    await q.dropTable("roles");
  },
};
