import { cookies } from 'next/headers';
import { prisma } from './prisma';

// A lightweight mock session framework utilizing JSON-based cookie authentication
export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'OWNER' | 'MEMBER' | 'VIEWER';
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = cookies();
  const sessionToken = cookieStore.get('ih_session');

  if (!sessionToken?.value) {
    return null;
  }

  try {
    const rawData = Buffer.from(sessionToken.value, 'base64').toString('utf-8');
    const parsed = JSON.parse(rawData);

    if (parsed && parsed.id) {
      // Confirm presence against DB for runtime isolation
      const dbUser = await prisma.user.findUnique({
        where: { id: parsed.id },
        select: { id: true, email: true, name: true, role: true },
      });

      if (dbUser) {
        return {
          id: dbUser.id,
          email: dbUser.email,
          name: dbUser.name || '',
          role: dbUser.role,
        };
      }
    }
  } catch (e) {
    // Session parse or validation failed
  }

  return null;
}

export async function requireAuth(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    throw new Error('Unauthorized Access. Please authenticate first.');
  }
  return session;
}

export async function getUserWorkspace(userId: string) {
  const membership = await prisma.teamMember.findFirst({
    where: { userId },
    include: { team: true },
  });
  return membership?.team || null;
}
