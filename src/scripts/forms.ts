// Odesílání formulářů na Google Apps Script endpoint (viz apps-script/Code.gs).
// Po nasazení scriptu sem vlož jeho /exec URL. Dokud je prázdná, web funguje
// normálně, jen se nic neodesílá (formuláře se chovají jako dřív).
export const FORMS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbx3k2PhzXg8xavUfP8KUDoq_j0KTgqPAhzfkc0Xq3zeslcv49fTc-NAFO0dR0SgPz5q9Q/exec';

/**
 * Odeslání dat na endpoint tak, aby přežilo i okamžité přesměrování stránky
 * (potvrzovací/děkovací stránka). Preferuje navigator.sendBeacon — ten je pro
 * fire-and-forget během navigace navržený; jinak fetch s keepalive. Obojí posílá
 * urlencoded (CORS-safelisted), takže statický web POSTuje na Apps Script bez
 * preflightu. Odpověď nečteme — úspěch hlásíme optimisticky.
 * Vrací true, pokud se odeslání podařilo naplánovat.
 */
export function submitForm(data: Record<string, string>): boolean {
  if (!FORMS_ENDPOINT) return false;
  // Příznak pro měření: BaseLayout ho na další stránce převede na dataLayer
  // událost lead_submit (GTM → GA4 generate_lead). Osobní údaje se neukládají.
  try {
    sessionStorage.setItem('uxmind-lead', JSON.stringify({
      form: data.form || '', service: data.service || data.study || '', lang: data.lang || '',
    }));
  } catch { /* měření nesmí shodit formulář */ }
  const body = new URLSearchParams(data).toString();
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/x-www-form-urlencoded;charset=UTF-8' });
      if (navigator.sendBeacon(FORMS_ENDPOINT, blob)) return true;
    }
    fetch(FORMS_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body,
    }).catch(() => {});
    return true;
  } catch {
    /* nikdy nesmí shodit odeslání formuláře na frontendu */
    return false;
  }
}

/**
 * Okamžité odeslání lead_submit do dataLayeru pro formuláře, které nepřesměrovávají
 * (žádost o studii). Spotřebuje příznak ze submitForm, takže se nezapočte dvakrát.
 */
export function trackLeadNow(): void {
  try {
    const raw = sessionStorage.getItem('uxmind-lead');
    if (!raw) return;
    sessionStorage.removeItem('uxmind-lead');
    const d = JSON.parse(raw);
    const w = window as unknown as { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer || []).push({
      event: 'lead_submit', lead_form: d.form || '', lead_service: d.service || '', lead_lang: d.lang || '',
    });
  } catch { /* měření nesmí shodit formulář */ }
}

// ── Ochrana proti botům bez CAPTCHA ─────────────────────────────
// Server (apps-script/Code.gs) vyžaduje: _ia=1 (proběhla interakce s formulářem),
// _t ≥ 3000 ms (doba od načtení formuláře) a prázdný honeypot _gotcha.
// Bot, který POSTuje rovnou na endpoint nebo formulář vyplní skriptem, tyto
// signály nemá → server ho zapíše do listu „Spam" a nic neodešle.
const armed = new WeakMap<HTMLFormElement, { t0: number; ia: boolean }>();

export function armForm(form: HTMLFormElement): void {
  if (armed.has(form)) return;
  const state = { t0: Date.now(), ia: false };
  armed.set(form, state);
  const mark = () => { state.ia = true; };
  ['keydown', 'pointerdown', 'touchstart', 'input'].forEach(ev =>
    form.addEventListener(ev, mark, { once: true, passive: true })
  );
}

export function botSignals(form: HTMLFormElement): Record<string, string> {
  const s = armed.get(form);
  return {
    _t: s ? String(Date.now() - s.t0) : '',
    _ia: s && s.ia ? '1' : '',
    _gotcha: (form.querySelector('[name="_gotcha"]') as HTMLInputElement | null)?.value || '',
  };
}
