import { prisma } from "@/lib/prisma";
import { DEFAULT_USER_ID, DEFAULT_USER_NAME } from "@/lib/constants";

/**
 * Single-user app — returns the seeded user.
 * If for any reason the user is missing (manual DB reset without seed),
 * upsert it so the app never throws on first load.
 */
export async function getCurrentUser() {
  return prisma.user.upsert({
    where: { id: DEFAULT_USER_ID },
    update: {},
    create: { id: DEFAULT_USER_ID, name: DEFAULT_USER_NAME },
  });
}
