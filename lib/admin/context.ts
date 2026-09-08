import { formatMonthParam, parseMonthParam } from '@/lib/calendar';
import { getLandingCopy } from '@/lib/landing-copy';
import { parseLandingLang } from '@/lib/landing-locale';
import { getAdminClientData, listAdminClients } from '@/lib/admin/actions';
import { readAdminClientParam } from '@/lib/admin/paths';

export async function loadAdminPageContext(sp: {
  client?: string;
  lang?: string;
  month?: string;
}) {
  const lang = parseLandingLang(sp.lang);
  const copy = getLandingCopy(lang).panel;
  const { year, month } = parseMonthParam(sp.month);
  const monthParam = formatMonthParam(year, month);
  const clients = await listAdminClients();
  const requested = readAdminClientParam(sp.client);
  const selectedEmail = requested && clients.some((c) => c.email === requested) ? requested : undefined;
  const client = selectedEmail ? await getAdminClientData(selectedEmail) : null;

  return { lang, copy, year, month, monthParam, clients, selectedEmail, client };
}
