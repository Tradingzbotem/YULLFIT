import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';
import PanelSection from '@/components/panel/PanelSection';
import ChangePasswordForm from '@/components/panel/ChangePasswordForm';
import AvatarSettingsForm from '@/components/panel/AvatarSettingsForm';
import { getPanelHeaderUser } from '@/app/(site)/konto/actions';
import { panelInitial } from '@/lib/konto/panel-user';

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const lang = parseLandingLang(sp.lang);
  const copy = getLandingCopy(lang).panel;
  const user = await getPanelHeaderUser();
  const initial = panelInitial(user?.name ?? '', user?.email ?? '');

  return (
    <PanelSection title={copy.tiles.settings.title} hint={copy.settingsHint}>
      <div className="flex flex-col gap-8">
        <AvatarSettingsForm copy={copy} photoUrl={user?.photoUrl ?? null} initial={initial} />
        <div className="border-t border-[rgba(55,58,54,0.1)] pt-8">
          <ChangePasswordForm copy={copy} />
        </div>
      </div>
    </PanelSection>
  );
}
