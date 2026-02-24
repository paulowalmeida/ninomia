import { UserRole } from "@ninomia/nino-contracts-lib";

export class RoleAdapter {
  static adaptRoleIdToDescription(role: UserRole): string {
    const roleMap: Record<UserRole, string> = {
      [UserRole.UNSPECIFIED]: 'UNSPECIFIED',
      [UserRole.UNRECOGNIZED]: 'UNRECOGNIZED',
      [UserRole.ADMIN]: 'ADMIN',
      [UserRole.SUPPORT]: 'SUPPORT',
      [UserRole.MERCHANT]: 'MERCHANT',
      [UserRole.CUSTOMER]: 'CUSTOMER',
      [UserRole.COURIER]: 'COURIER',
      [UserRole.GUEST]: 'GUEST',
    };

    return roleMap[role] || 'UNRECOGNIZED';
  }
  static adaptDescriptionToRoleId(role: string): UserRole {
    const roleMap: Record<string, UserRole> = {
      'UNSPECIFIED': UserRole.UNSPECIFIED,
      'UNRECOGNIZED': UserRole.UNRECOGNIZED,
      'ADMIN': UserRole.ADMIN,
      'SUPPORT': UserRole.SUPPORT,
      'MERCHANT': UserRole.MERCHANT,
      'CUSTOMER': UserRole.CUSTOMER,
      'COURIER': UserRole.COURIER,
      'GUEST': UserRole.GUEST,
    };

    return roleMap[role] || UserRole.UNRECOGNIZED;
  }
}