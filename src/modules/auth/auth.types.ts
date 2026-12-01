export interface AuthenticatedUser {
  id: string;
  full_name: string;
  email: string;
  roles: Array<{
    id: string;
    role_name: string;
    company_id: string | null; // null = platform-level role
    is_system: boolean;
    permissions: string[];
  }>;
}
