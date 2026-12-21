---
title: "Jak funguje eye tracking a co z měření pozornosti vyčtete"
date: "2026-12-21"
author: "Ing. Jan Petružálek, Ph.D."
excerpt: "Jak eye tracking měří pohled, čím se liší laboratoř od mobilních brýlí, co ukáže heatmapa a co ne. S čísly ze tří našich studií na 251 lidech."
coverImage: "/images/blog/eye-tracking-mobilni-bryle-tym-tribuna-fc-hradec-kralove.webp"
tags: ["Eye Tracking", "UX Výzkum", "Terénní měření"]
featured: true
draft: false
---

Eye tracking měří, kam se člověk dívá, jak dlouho a v jakém pořadí. Kamera sleduje oko a software z toho spočítá bod na obrazovce nebo ve scéně, na který právě míří pohled. Výsledkem není názor respondenta, ale záznam toho, co skutečně viděl a co přehlédl.

Jen ve třech studiích, ze kterých jsou čísla níž, jsme takhle v laboratoři změřili 251 lidí. Na fotce nahoře se chystá měření na tribuně FC Hradec Králové: dva lidé už mají nasazené mobilní eye-trackingové brýle a záznamovou jednotku v ruce.

## Přehled základních údajů

| Vlastnost | Hodnota |
| --- | --- |
| Co se měří | fixace (kde pohled spočine), sakády (rychlé přeskoky mezi fixacemi), délka a pořadí pohledů |
| Princip | infračervené světlo a kamera, která snímá zornici a odlesk na rohovce |
| Typy zařízení | stacionární eye tracker u monitoru, mobilní eye-trackingové brýle |
| Typické výstupy | heatmapa, dráha pohledu, metriky pro předem vyznačené oblasti |
| Co doplňuje | měření odporu kůže (GSR), analýza mimiky, rozhovor, dotazník |
| Co neřekne sám | proč se člověk dívá právě tam a co si o tom myslí |

## Jak eye tracking měří pohled?

Eye tracker posvítí do oka slabým infračerveným světlem, které člověk nevidí. Kamera pak snímá dvě věci: střed zornice a malý odlesk světla na rohovce. Když se oko otočí, změní se vzdálenost mezi nimi a z té software dopočítá směr pohledu.

Každé měření začíná kalibrací. Respondent se podívá na několik bodů, jejichž polohu známe, a přístroj se naučí, jak se právě jeho oko při pohledu na ně chová. Bez kalibrace by data byla nepřesná, protože každé oko je jinak velké a jinak posazené.

Oko se po stránce nepohybuje plynule. Přeskakuje rychlými sakádami a mezi nimi se na zlomek sekundy zastaví. Těmto zastávkám se říká fixace a právě během nich mozek zpracovává, co vidí. Většina metrik proto počítá s fixacemi: kolik jich na daném místě bylo, jak dlouho trvaly a kdy přišla první.

## Stacionární eye tracker, nebo mobilní brýle?

Záleží na tom, kde se rozhodování odehrává. Web, aplikace nebo reklamní kreativa se testují u monitoru. Prodejna, výrobní linka nebo stadion se měří brýlemi přímo na místě.

**Stacionární eye tracker** je lišta pod monitorem. Respondent sedí v laboratoři, plní úkol na webu a nic na sobě nemá. Výhodou je přesnost a to, že všichni vidí naprosto stejný podnět, takže se varianty dají spolehlivě porovnat.

**Mobilní eye-trackingové brýle** vypadají skoro jako obyčejné obroučky. V rámečku mají kamery na oči i kameru, která snímá, co má člověk před sebou. Záznam se ukládá do malé jednotky v kapse. Člověk se může volně pohybovat, takže měříme v reálném prostředí, ne v jeho napodobenině.

<figure class="viz my-10">
  <img src="/images/kalibrace-eye-tracking-bryli-stadion.webp" alt="Kalibrace mobilních eye-trackingových brýlí před měřením na tribuně stadionu FC Hradec Králové" title="Kalibrace brýlí před terénním měřením" width="1920" height="1280" loading="lazy" decoding="async" class="w-full border border-brand-black/10" />
  <figcaption class="font-mono text-[11px] text-brand-black/60 mt-3">Kalibrace brýlí před zápasem FC Hradec Králové, listopad 2026.</figcaption>
</figure>

Na zápase FC Hradec Králové jsme fanouškům nasadili brýle a zaznamenali jejich pohled od vstupu na stadion přes občerstvení až po penaltu. U takového měření nejde o jednu obrazovku, ale o celou návštěvu: které značení lidé najdou, kde bloudí a které reklamní plochy vůbec zaregistrují. Jak měření v terénu probíhá krok za krokem, od nasazení brýlí po heatmapu, ukazuje tohle video. Podrobnosti najdete na stránce [terénní měření](/sluzby/terenni-mereni).

<figure class="my-10">
  <div class="aspect-video">
    <iframe src="https://www.youtube-nocookie.com/embed/RbpnEFTicTE" title="Jak funguje eye tracking v terénu? Od nasazení brýlí po heatmapu" class="w-full h-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  </div>
</figure>

## Co z měření vznikne: heatmapa, dráha pohledu a metriky

**Heatmapa** sčítá pohledy všech respondentů do jedné barevné mapy. Teplá místa přitáhla nejvíc pozornosti, studená skoro žádnou. Je to nejsrozumitelnější výstup, a proto se nejčastěji ukazuje v prezentacích.

**Dráha pohledu** (gaze plot) ukazuje jednoho člověka: kam se podíval nejdřív, kam pak a kde se vracel. Z ní je vidět, jestli někdo na stránce hledá, nebo rovnou ví, kam jít.

**Oblasti zájmu** (AOI, areas of interest) si před analýzou vyznačíme ručně, například tlačítko „Do košíku“, cenu nebo logo partnera na banneru. Pro každou oblast pak spočítáme:

- kolik lidí se na ni vůbec podívalo,
- za jak dlouho na ni padl první pohled (time to first fixation),
- jak dlouho na ní pohled celkem setrval (dwell time),
- kolik fixací na ní bylo.

Teprve tahle čísla dovolí říct, že varianta A přitáhla pozornost k ceně o dvě sekundy dřív než varianta B. Samotná heatmapa takové srovnání neunese.

## Co ukázaly naše studie

Tři experimenty z disertační práce, která vznikla v laboratoři FIMEYELAB na Univerzitě Hradec Králové, odpovídají na otázky, které řeší skoro každý e-shop nebo marketér.

> **Zkušenost z praxe:** U reklamních bannerů realitní kanceláře (106 respondentů) přitáhl portrét ženy víc fixací než portrét muže. Celkový počet fixací na banner byl ale v obou variantách skoro stejný a na textu sdělení jich ubylo. Pozornost tedy nepřibyla, jen se část přesunula od textu k portrétu. Na pohlaví toho, kdo se díval, přitom nezáleželo.

U produktových fotek (84 respondentů) jsme porovnávali čistý packshot s produktem „na člověku“. Úkol nad fotkou s člověkem trval déle, rozdíl byl statisticky významný (p = 0,037). V dotazníku přitom respondenti obě varianty hodnotili podobně. Podrobnosti jsou v případové studii [packshot vs. lifestyle fotografie](/pripadove-studie/produktove-fotografie-e-commerce).

U tří šablon e-shopů (61 respondentů) našlo cílový produkt do minuty 60 lidí z 61. Rozdíly se ukázaly až uvnitř produktových karet: karta s nejvíc údaji vyžadovala při ověřování produktu víc fixací než jednodušší karty. Víc informací ve výpisu tedy výběr nezrychlilo. Celé srovnání najdete ve studii [eye tracking šablon e-shopu](/pripadove-studie/sablony-e-shopu).

Všechny tři studie měřily mladé lidi, hlavně studenty jedné fakulty ve věku 18 až 31 let. Výsledky proto berte jako ukázku toho, co eye tracking dokáže odhalit, ne jako pravidlo pro každý web.

## Proč nestačí heatmapa kliků ani dotazník

Nejzajímavější zjištění se táhne všemi třemi studiemi: to, co lidé dělali očima, nesouviselo s tím, jak web potom sami ohodnotili. Respondent klidně napíše, že se mu stránka líbila a vyznal se v ní, i když na ní hledal déle než ostatní. Dotazník zachytí dojem, eye tracking průběh.

Heatmapy kliků a pohybu myši z běžných analytických nástrojů jsou užitečné a doporučujeme je jako první krok. Odhalí většinu hrubých problémů levně a na velkém vzorku. Jenže myš není oko. Kliknutí ukáže jen místo, kde se člověk rozhodl, ne to, co předtím četl, přehlédl nebo zbytečně zkoumal. Eye tracking má smysl tam, kde analytika řekne „tady lidé odcházejí“ a nikdo neví proč.

## Co eye tracking neřekne

Eye tracking ukáže, kam se člověk díval. Neukáže, co si přitom myslel. Dlouhá fixace na ceně může znamenat zájem stejně jako zmatek. Proto se pohled kombinuje s dalšími daty:

- odpor kůže (GSR) prozradí, že se v těle něco změnilo, třeba nervozita nebo nadšení, ale ne co přesně,
- analýza mimiky z webkamery doplní, jestli se ve tváři objevila emoce,
- rozhovor po měření nad vlastním záznamem vysvětlí, co bylo vědomé a co ne.

Ani spojení všech dat ale samo nic nerozhodne. Záznam může zkreslit rušivý vliv v místnosti, únava respondenta nebo nevhodně zvolený úkol. Proto data vždy čte člověk se zkušeností z UX, který z nich udělá konkrétní doporučení, třeba přesunout údaj o dopravě z výpisu do detailu produktu.

## Na co se lidé často ptají

<div class="not-prose border-t border-brand-black/10 my-8">
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Je eye tracking totéž co heatmapa z Hotjaru nebo Microsoft Clarity?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Ne. Tyto nástroje zaznamenávají kliky, pohyb myši a scrollování. Eye tracking měří skutečný pohled očí. Myš často leží jinde, než kam se člověk dívá, a heatmapa kliků proto neukáže, co lidé četli, ale neklikli na to.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Dá se eye tracking dělat přes obyčejnou webkameru?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Dá, ale s menší přesností. Webkamera nemá infračervené přisvícení a hůř zvládá pohyb hlavy nebo horší světlo. Na hrubý odhad, které části stránky přitáhnou pozornost, to stačit může. Na detaily typu jednotlivé řádky v produktové kartě je lepší laboratorní eye tracker.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Omezují mobilní brýle respondenta?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Málo. Brýle jsou lehké a záznamová jednotka se vejde do kapsy, takže se člověk může volně pohybovat po prodejně nebo stadionu. Proto se s nimi měří v reálném provozu, kde by stacionární eye tracker nešel použít.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Pro koho se eye tracking vyplatí?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Pro každého, kdo rozhoduje o rozložení stránky, obalu, reklamy nebo prostoru a nechce to dělat podle názoru nejhlasitějšího člověka v týmu. Dlouho si ho kvůli ceně techniky dovolily hlavně velké firmy. Dnes dává smysl i e-shopu, který řeší konkrétní problém, třeba proč lidé nedokončují objednávku.</p>
  </details>
  <details class="group border-b border-brand-black/10">
    <summary class="flex justify-between items-center gap-6 cursor-pointer py-5 font-display text-lg md:text-xl font-bold list-none [&::-webkit-details-marker]:hidden">
      Musím hned objednat celou eye-trackingovou studii?
      <span class="font-mono text-xl shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <p class="text-brand-black/70 leading-relaxed pb-6 max-w-3xl">Ne. Často stačí začít odborným posouzením webu bez kamery a běžnou analytikou, které odhalí většinu problémů. Eye tracking přichází na řadu až u míst, kde zbývá otázka, na kterou levnější metody neodpoví. Studii pak navrhujeme na míru konkrétní otázce, ne jako balík měření všeho.</p>
  </details>
</div>

## Závěrečné doporučení

Eye tracking nepotřebujete na každou změnu tlačítka. Vyplatí se ve chvíli, kdy analytika ukáže problém, ale ne jeho příčinu, nebo když se rozhodujete mezi variantami, které se dotazníkem rozlišit nedají. Začněte otázkou, na kterou chcete znát odpověď, a teprve k ní volte metodu.

Pokud nevíte, jestli je eye tracking pro váš web nebo provoz ta správná metoda, začněte [UX auditem](/sluzby/ux-audit). Když už víte, co chcete změřit, podívejte se, jak probíhá [eye tracking v laboratoři](/sluzby/eye-tracking), nebo nám rovnou [napište](/kontakt).
