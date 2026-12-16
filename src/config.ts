/**
 * Jediný zdroj pravdy pro rozpracované (zatím vypnuté) funkce webu.
 * Přepnutím na `true` se funkce zapne všude naráz — žádné hledání `!hidden`
 * po šablonách. Díky tomu se konverzní prvek nemůže omylem odkrýt na produkci.
 */
export const features = {
  /**
   * Kontaktní formulář. false = místo formuláře se zobrazí overlay „PŘIPRAVUJEME"
   * s výzvou napsat e-mail; formulář za ním je jen dekorativní (disabled).
   * Před zapnutím: napojit odeslání přes forms.ts (FORMS_ENDPOINT).
   */
  contactForm: true,

  /**
   * Stažení případové studie za lead (CTA „Vyžádat studii" + modal s formulářem).
   * false = CTA sekce se skryje, feature je nedosažitelná.
   * Před zapnutím: (1) doplnit reálné `data-pdf` URL do formulářů studií,
   * (2) nasadit Apps Script a vyplnit FORMS_ENDPOINT, (3) ověřit consent flow.
   */
  studyDownloads: false,
} as const;

/**
 * Blog (/blog, v menu „Studie ▾ → Články“). Spuštění: BLOG_LIVE = true + přejmenovat src/pages/_blog → src/pages/blog.
 * Zapnout až s prvním skutečným článkem – zástupné články mají draft: true.
 */
export const BLOG_LIVE = true;
