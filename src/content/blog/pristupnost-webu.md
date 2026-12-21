---
title: "Přístupnost webu: co zkontrolovat, než schválíte grafiku"
date: "2026-12-15"
author: "Ing. Jan Petružálek, Ph.D."
excerpt: "Přístupnost webu se nejlevněji opravuje v návrhu. Co zkontrolovat před schválením grafiky, co říká zákon a kdy stačí automatická kontrola."
coverImage: "/images/blog/pristupnost-webu-kontrast.webp"
tags: ["Přístupnost", "UX Audit", "Redesign webu"]
featured: true
draft: false
---

Přístupnost webu znamená, že web zvládne používat i člověk, který hůř vidí, ovládá počítač jen klávesnicí nebo poslouchá stránku přes čtečku obrazovky. Nejlevněji se řeší v návrhu. Jeden špatně zvolený kontrast v grafice se jinak zopakuje na stovkách stránek.

Projděte si, co zkontrolovat v návrhu, co říká zákon a kdy stačí automatická kontrola.

## Přehled základních údajů

| Vlastnost | Hodnota |
| --- | --- |
| Co to je | Web použitelný i pro lidi se zrakovým, pohybovým nebo sluchovým omezením |
| Mezinárodní pravidla | WCAG 2.1, úroveň AA |
| Minimální kontrast běžného textu | 4,5 : 1 (velký text 3 : 1) |
| Povinnost pro veřejnou správu | zákon č. 99/2019 Sb. |
| Povinnost pro vybrané služby firem | zákon č. 424/2023 Sb., účinný od 28. 6. 2025 |
| Kdy kontrolovat | v prototypu, před schválením grafiky |

## Proč řešit přístupnost už v návrhu?

V návrhu je oprava změna jedné barvy v grafickém manuálu. Po spuštění znamená zásah do šablon, obsahu a často i do smlouvy s dodavatelem.

<figure class="viz my-10 border border-brand-black/10 p-6">
  <p class="font-mono text-xs tracking-widest text-brand-black/60 mb-6">[ KDY SE PŘÍSTUPNOST OPRAVUJE NEJSNÁZ ]</p>
  <div class="grid grid-cols-5 gap-2 items-end h-40">
    <div class="h-[14%]" style="background:#2D62FC"></div>
    <div class="h-[24%]" style="background:#2D62FC"></div>
    <div class="h-[38%]" style="background:#2D62FC"></div>
    <div class="h-[68%]" style="background:#B8C7FF"></div>
    <div class="h-full" style="background:#B8C7FF"></div>
  </div>
  <div class="grid grid-cols-5 gap-2 mt-3 font-mono text-[11px] tracking-wide text-brand-black/70">
    <span>ZADÁNÍ</span><span>GRAFICKÝ MANUÁL</span><span>PROTOTYP</span><span>HOTOVÝ WEB</span><span>PO SPUŠTĚNÍ</span>
  </div>
  <div class="grid grid-cols-5 gap-2 mt-2"><span class="col-span-3 border-t-2 pt-2 font-mono text-[11px]" style="border-color:#2D62FC;color:#2D62FC">TADY JE OPRAVA NEJLEVNĚJŠÍ</span></div>
  <figcaption class="font-mono text-[11px] text-brand-black/60 mt-5">Ilustrační schéma: čím později se chyba najde, tím víc šablon, stránek a obsahu je potřeba upravit.</figcaption>
</figure>

## Co zkontrolovat v návrhu webu

Většinu chyb odhalíte už na klikacím prototypu nebo na statických obrazovkách. Projděte hlavně těchto pět oblastí.

### Kontrast textu a pozadí

Běžný text potřebuje kontrast aspoň 4,5 : 1, velký text aspoň 3 : 1. Přesná pravidla popisuje <a href="https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html" target="_blank" rel="noopener">W3C v kritériu Contrast (Minimum)</a>.

Nejčastější chyba je bílý text na světlém podkladu: přes fotografii nebo přes zástupnou plochu, která v návrhu čeká na obrázek. Pomůže tmavý přechod pod textem, plný podklad, nebo text posunutý mimo obrázek.

> **Zkušenost z praxe:** Při jednom z posledních posouzení návrhů měl bílý název na šedé ploše, která v návrhu čekala na fotku, kontrast pod 2 : 1. S fotografií by možná prošel, se zástupnou plochou ho skoro nešlo přečíst. Zástupný obsah proto kontrolujeme stejně jako ten finální.

<figure class="viz my-10">
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <div><div class="p-5 h-32 flex flex-col justify-end" style="background:#CECECE;color:#fff"><p class="font-display font-bold text-xl">Otevřeno dnes 9–17 h</p></div><p class="font-display font-bold text-lg mt-2">1,6&nbsp;:&nbsp;1</p><p class="font-mono text-[11px] text-brand-black/60">NESPLŇUJE</p></div>
    <div><div class="p-5 h-32 flex flex-col justify-end" style="background:#949494;color:#fff"><p class="font-display font-bold text-xl">Otevřeno dnes 9–17 h</p></div><p class="font-display font-bold text-lg mt-2">3&nbsp;:&nbsp;1</p><p class="font-mono text-[11px] text-brand-black/60">JEN PRO VELKÝ TEXT</p></div>
    <div><div class="p-5 h-32 flex flex-col justify-end" style="background:#767676;color:#fff"><p class="font-display font-bold text-xl">Otevřeno dnes 9–17 h</p></div><p class="font-display font-bold text-lg mt-2">4,5&nbsp;:&nbsp;1</p><p class="font-mono text-[11px]" style="color:#2D62FC">SPLŇUJE WCAG 2.1 AA</p></div>
  </div>
  <figcaption class="font-mono text-[11px] text-brand-black/60 mt-4">Bílý text na šedé. Poměry jsou skutečné, spočítané podle vzorce WCAG.</figcaption>
</figure>

### Struktura nadpisů

Čtečka obrazovky prochází stránku podle nadpisů, podobně jako když očima přelétnete obsah. Stránka má mít jeden hlavní nadpis a úrovně by neměly přeskakovat. Úroveň nadpisu se volí podle významu, ne podle toho, jak velké písmo grafik zrovna potřeboval.

### Ovládání klávesnicí

Zkuste prototyp projít jen tabulátorem. Vidíte pořád, kde na stránce jste? Dostanete se do menu, filtrů a formuláře? Viditelné zvýraznění aktivního prvku (fokus) často chybí už v grafice, protože ho nikdo nenakreslil.

<figure class="viz my-10 border border-brand-black/10 p-6">
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div><p class="font-mono text-[11px] tracking-widest text-brand-black/60 mb-4">BEZ FOKUSU</p><span class="inline-block border border-brand-black px-5 py-2.5 font-mono text-xs tracking-widest">KOUPIT VSTUPENKU</span><p class="text-sm text-brand-black/70 mt-4">Kdo ovládá web klávesnicí, neví, na kterém tlačítku právě je.</p></div>
    <div><p class="font-mono text-[11px] tracking-widest mb-4" style="color:#2D62FC">S VIDITELNÝM FOKUSEM</p><span class="inline-block border border-brand-black px-5 py-2.5 font-mono text-xs tracking-widest" style="outline:3px solid #2D62FC;outline-offset:3px">KOUPIT VSTUPENKU</span><p class="text-sm text-brand-black/70 mt-4">Výrazný rámeček ukáže, co se stane po stisku Enteru.</p></div>
  </div>
</figure>

### Orientace a odkazy

Úrovně menu musí jít od sebe na první pohled rozeznat. Odkaz, který vede na jiný web, by to měl dát najevo.

### Velikost klikacích ploch a písma

Tlačítka a odkazy musí jít na telefonu trefit prstem. Novější verze pravidel WCAG 2.2 počítá s klikací plochou aspoň 24 × 24 px. Text by měl zůstat čitelný i po zvětšení v prohlížeči na dvojnásobek. Hlídejte i plovoucí prvky, které se položí přes ovládání.

> **Praktický tip:** Automatický nástroj najde nejhrubší chyby během pár minut, ale změří jen to, co jde změřit: kontrast, nadpisy, ovládání klávesnicí. Jestli dává smysl pořadí obsahu pro čtečku nebo jestli popisky obrázků něco říkají, musí posoudit člověk.

## Co říká zákon

V Česku dnes platí dva zákony a záleží na tom, kdo web provozuje. Druhý neurčuje okruh firem, ale vyjmenovává výrobky a služby.

<div class="viz my-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-brand-black/10 border border-brand-black/10">
  <div class="bg-brand-white p-6"><p class="font-mono text-[11px] tracking-widest text-brand-black/60 mb-3">VEŘEJNÁ SPRÁVA · OD 2019</p><p class="font-display font-bold text-2xl mb-3"><a href="https://www.zakonyprolidi.cz/cs/2019-99" target="_blank" rel="noopener">Zákon č. 99/2019 Sb.</a></p><p class="text-base text-brand-black/70">Ministerstva, kraje, obce a další veřejnoprávní subjekty. Týká se jejich webů a mobilních aplikací.</p></div>
  <div class="bg-brand-white p-6"><p class="font-mono text-[11px] tracking-widest text-brand-black/60 mb-3">FIRMY · OD 28. 6. 2025</p><p class="font-display font-bold text-2xl mb-3"><a href="https://www.zakonyprolidi.cz/cs/2023-424" target="_blank" rel="noopener">Zákon č. 424/2023 Sb.</a></p><p class="text-base text-brand-black/70">Přebírá evropský akt o přístupnosti (EAA). Na webu hlavně prodej spotřebitelům přes e-shop nebo aplikaci, dále bankovní služby a doprava. Nejmenší podniky mají výjimky, pokuta až 10 milionů Kč.</p></div>
</div>

Jako technické měřítko se v praxi používá evropská norma EN 301 549, která pro weby vychází z WCAG 2.1 na úrovni AA. Tento článek nenahrazuje právní radu. Jestli se povinnost týká právě vašeho webu, ověřte s právníkem.

## Stačí automatická kontrola?

Nestačí, ale je to dobrý začátek. Nástroje jako WAVE, Lighthouse nebo axe změří kontrast, strukturu nadpisů a chybějící popisky. Neřeknou ale, jestli je stránka srozumitelná, jestli popisky dávají smysl a jestli se v ní člověk se čtečkou zorientuje.

<div class="viz my-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-brand-black/10 border border-brand-black/10">
  <div class="bg-brand-white p-6"><p class="font-mono text-[11px] tracking-widest text-brand-black/60 mb-4">ZMĚŘÍ STROJ</p><ul class="space-y-2 text-base text-brand-black/80"><li>✓ kontrast textu a pozadí</li><li>✓ strukturu nadpisů</li><li>✓ chybějící popisky obrázků a polí</li><li>✓ část ovládání klávesnicí</li></ul></div>
  <div class="bg-brand-white p-6"><p class="font-mono text-[11px] tracking-widest mb-4" style="color:#2D62FC">POSOUDÍ ČLOVĚK</p><ul class="space-y-2 text-base text-brand-black/80"><li>→ jestli je text srozumitelný</li><li>→ jestli popisky dávají smysl</li><li>→ pořadí obsahu pro čtečku</li><li>→ orientaci v menu a odkazech</li></ul></div>
</div>

Rozlišujte proto měření a audit shody. Strojová kontrola je filtr, který rychle ukáže nejhorší místa. Shodu s pravidly WCAG potvrdí až ruční audit, a jak se web používá v praxi, ukáže testování s lidmi.

## Jak přístupnost zařadit do redesignu webu

1. **Napište ji do zadání.** Stačí věta „web splní WCAG 2.1 na úrovni AA“. Bez ní ji dodavatel právem bere jako práci navíc.
2. **Zkontrolujte grafický manuál.** Barvy textu a pozadí, velikosti písma, stavy tlačítek včetně fokusu.
3. **Projděte prototyp.** Kontrast, nadpisy, klávesnice, orientace v menu.
4. **Ověřte hotový web před spuštěním.** Strojově i ručně, ideálně i s uživateli.

Když přístupnost do zadání nedáte a objeví se až v připomínkách ke grafice, dodavatel ji oprávněně bere jako práci navíc a řeší se cena i termín.

## Na co se lidé často ptají

<div class="not-prose border-t border-brand-black/10 my-8">
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Co je přístupnost webu jednoduše?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Web je přístupný, když ho zvládne používat co nejvíc lidí bez ohledu na zrak, sluch, pohyb nebo zařízení. Prakticky to znamená čitelný kontrast, logickou strukturu, ovládání klávesnicí a popisky, které rozumí i čtečka obrazovky.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Musí můj web splňovat přístupnost ze zákona?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Weby veřejné správy ano, podle zákona č. 99/2019 Sb. Firmy od 28. června 2025 podle zákona č. 424/2023 Sb., pokud poskytují vyjmenované služby, typicky prodej spotřebitelům přes e-shop. Nejmenší podniky mají výjimky, konkrétní případ je dobré ověřit s právníkem.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Jaký kontrast textu je dostatečný?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Podle WCAG 2.1 na úrovni AA aspoň 4,5 : 1 u běžného textu a 3 : 1 u velkého textu. Bílý text přes světlou fotografii tuhle hranici často nesplní ani zdaleka.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Jak rychle zjistím, jestli je web přístupný?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Základní představu dá automatický nástroj za pár minut. Ten ale zachytí jen část problémů. Spolehlivý obraz dá až ruční kontrola podle WCAG doplněná průchodem klávesnicí a čtečkou obrazovky.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Je přístupnost jen pro lidi s postižením?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Ne. Dobrý kontrast ocení každý, kdo čte z telefonu na slunci. Ovládání klávesnicí využijí lidé se zraněnou rukou a srozumitelná struktura pomáhá starším i spěchajícím návštěvníkům.</p>
  </details>
</div>

## Závěrečné doporučení

Přístupnost webu nechte řešit co nejdřív. Napište ji do zadání, zkontrolujte grafický manuál a projděte prototyp, než schválíte grafiku. Strojová kontrola je rychlý filtr, ne potvrzení shody. Když nevíte, jestli návrh od dodavatele obstojí, pomůže nezávislé posouzení: v rámci [UX auditu](/sluzby/ux-audit) projdeme návrh z pohledu použitelnosti i přístupnosti a dostanete seřazený seznam úprav s místem na stránce. Víc o tom, s čím pomáháme u [webů a aplikací](/segmenty/weby).
