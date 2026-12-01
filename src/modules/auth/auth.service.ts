import bcrypt from "bcryptjs";
import { UniqueConstraintError } from "sequelize";
import { sequelize } from "../../config/db.js";
import { ROLES } from "../../constants/roles.constant.js";
import { ApiError } from "../../middleware/error-handlers/ApiError.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyToken,
} from "../../utils/token.util.js";
import { Role } from "../models/role.model.js";
import { User } from "../models/user.model.js";
import { UserRole } from "../models/user-role.model.js";
import { loadAuthenticatedUser } from "./auth-user.loader.js";
import type { LoginInput, RegisterSeekerInput } from "./auth.validation.js";

const BCRYPT_ROUNDS = 12;

// Used when the email is unknown, so login takes the same time either way
let dummyHash: string | undefined;
async function getDummyHash() {
  return (dummyHash ??= await bcrypt.hash(
    "not-a-real-password",
    BCRYPT_ROUNDS,
  ));
}

function issueTokens(userId: string) {
  return {
    accessToken: signAccessToken(userId),
    refreshToken: signRefreshToken(userId),
  };
}

export class AuthService {
  static async registerSeeker(input: RegisterSeekerInput) {
    const existing = await User.findOne({
      where: { email: input.email },
      attributes: ["id"],
    });
    if (existing)
      throw ApiError.conflict("An account with this email already exists");

    const seekerRole = await Role.findOne({
      where: { role_name: ROLES.JOB_SEEKER, is_system: true, company_id: null },
      attributes: ["id"],
    });
    if (!seekerRole)
      throw ApiError.internal("System roles are not set up. Run the seeders.");

    const password_hash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);

    let userId: string;
    try {
      // The user and their role are saved together, or not at all
      userId = await sequelize.transaction(async (t) => {
        const user = await User.create(
          { full_name: input.full_name, email: input.email, password_hash },
          { transaction: t },
        );
        await UserRole.create(
          { user_id: user.id, role_id: seekerRole.id },
          { transaction: t },
        );
        return user.id;
      });
    } catch (err) {
      // Two sign-ups with the same email at the same moment
      if (err instanceof UniqueConstraintError) {
        throw ApiError.conflict("An account with this email already exists");
      }
      throw err;
    }

    const user = await loadAuthenticatedUser(userId);
    return { user, ...issueTokens(userId) };
  }

  static async login(input: LoginInput) {
    const user = await User.findOne({ where: { email: input.email } });

    const hash = user?.password_hash ?? (await getDummyHash());
    const passwordOk = await bcrypt.compare(input.password, hash);

    // One message for "no such user" and "wrong password" so emails can't be probed
    if (!user || !user.password_hash || !passwordOk) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const authUser = await loadAuthenticatedUser(user.id);
    return { user: authUser, ...issueTokens(user.id) };
  }

  static async refresh(refreshToken: string) {
    const userId = verifyToken(refreshToken, "refresh");
    const user = await User.findByPk(userId, { attributes: ["id"] });
    if (!user) throw ApiError.unauthorized("User no longer exists");
    return issueTokens(userId);
  }

  static async me(userId: string) {
    const user = await loadAuthenticatedUser(userId);
    if (!user) throw ApiError.unauthorized("User no longer exists");
    return user;
  }
}
