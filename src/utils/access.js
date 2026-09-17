export const ADMIN_ROLES = new Set(['MASTER_ADMIN', 'ADMIN']);
export const OPERATIONAL_ROLES = new Set(['MASTER_ADMIN', 'ADMIN', 'CANTEEN_MANAGER']);
export const isCanteenManager = user => user?.role === 'CANTEEN_MANAGER';

export function hasRole(user, roles) {
  if (!user?.role) return false;
  const allowed = roles instanceof Set ? roles : new Set(roles || []);
  return allowed.has(user.role);
}

// Permissions are read from the authenticated backend user when present. This is
// UI convenience only: API authorization remains the final authority.
export function hasPermission(user, permission) {
  if (!permission) return true;
  const permissions = user?.permissions;
  if (Array.isArray(permissions)) return permissions.includes(permission) || permissions.includes('*');
  if (permissions && typeof permissions === 'object') return permissions[permission] === true || permissions['*'] === true;
  return false;
}

export const isAdmin = user => hasRole(user, ADMIN_ROLES);
export const isOperational = user => hasRole(user, OPERATIONAL_ROLES);
