import { listEntries } from '@/lib/db';
import { prisma } from '@/lib/prisma';
import { isAdminEmail } from '@/lib/yullfit/utils';
import { asPanelPhotoUrl, panelDisplayName, type PanelHeaderUser } from '@/lib/konto/panel-user';

export async function resolvePanelHeaderUser(email: string | null | undefined): Promise<PanelHeaderUser | null> {
  const id = email?.trim() ?? '';
  if (!id || id === 'demo') return null;

  let profileName: string | null = null;
  let photoUrl: string | null = null;
  let userName: string | null = null;

  try {
    const [profile, user] = await Promise.all([
      listEntries<{ name?: string; photoUrl?: string }>(id, 'profile', { order: 'desc', limit: 1 }),
      prisma.user.findFirst({
        where: { email: { equals: id, mode: 'insensitive' } },
        select: { name: true },
      }),
    ]);
    profileName = profile[0]?.payload?.name ?? null;
    photoUrl = asPanelPhotoUrl(profile[0]?.payload?.photoUrl);
    userName = user?.name ?? null;
  } catch {
    try {
      const profile = await listEntries<{ name?: string; photoUrl?: string }>(id, 'profile', {
        order: 'desc',
        limit: 1,
      });
      profileName = profile[0]?.payload?.name ?? null;
      photoUrl = asPanelPhotoUrl(profile[0]?.payload?.photoUrl);
    } catch {
      /* keep empty */
    }
  }

  return {
    email: id,
    name: panelDisplayName(id, profileName || userName),
    photoUrl,
    isAdmin: isAdminEmail(id),
  };
}
