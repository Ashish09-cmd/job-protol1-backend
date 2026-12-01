import { Permission } from "../models/permission.model.js";
import { Role } from "../models/role.model.js";
import { User } from "../models/user.model.js";
import type { AuthenticatedUser } from "./auth.types.js";

export async function loadAuthenticatedUser(
  userId: string,
): Promise<AuthenticatedUser | null> {
  const user = await User.findByPk(userId, {
    attributes: ["id", "full_name", "email"], // never load password_hash here
    include: [
      {
        model: Role,
        as: "roles",
        attributes: ["id", "role_name", "company_id", "is_system"],
        through: { attributes: [] },
        include: [
          {
            model: Permission,
            as: "permissions",
            attributes: ["permission_key"],
            through: { attributes: [] },
          },
        ],
      },
    ],
  });
  if (!user) return null;

  return {
    id: user.id,
    full_name: user.full_name,
    email: user.email,
    roles: (user.roles ?? []).map((role) => ({
      id: role.id,
      role_name: role.role_name,
      company_id: role.company_id,
      is_system: role.is_system,
      permissions: (role.permissions ?? []).map((p) => p.permission_key),
    })),
  };
}
