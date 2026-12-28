// Vertaling EN → NL met de ingebouwde Translator API van de browser.
// - Engels is de originele tekst; NL wordt live vertaald.
// - Niet ondersteund (gsm, Safari, Firefox)? Dan blijft de knop verborgen.
// - Teksten met translate="no" (logo, merknamen) worden overgeslagen.

type Lang = 'en' | 'nl';

interface TranslatorInstance {
  translate(text: string): Promise<string>;
}
interface TranslatorStatic {
  availability(options: { sourceLanguage: string; targetLanguage: string }): Promise<string>;
  create(options: { sourceLanguage: string; targetLanguage: string }): Promise<TranslatorInstance>;
}

const SOURCE = 'en';
const TARGET = 'nl';
const STORAGE_KEY = 'kaynan-lang';
const SKIP = '[translate="no"], script, style, noscript, svg';

const api = (globalThis as unknown as { Translator?: TranslatorStatic }).Translator;
const switches = document.querySelectorAll<HTMLElement>('.js-lang');

const originalText = new Map<Text, string>();      // tekstknoop → Engelse tekst
const originalAttr = new Map<Element, string>();   // aria-label → Engelse tekst
const cache = new Map<string, string>();           // al vertaald? niet opnieuw doen
let translator: TranslatorInstance | null = null;
let current: Lang = 'en';

function readStored(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'nl' ? 'nl' : 'en';
  } catch {
    return 'en';
  }
}

function store(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* geen opslag beschikbaar: geen probleem */
  }
}

function setState(lang: Lang, busy = false) {
  current = lang;
  document.documentElement.lang = lang;
  switches.forEach((el) => {
    el.classList.toggle('c-lang--nl', lang === 'nl');
    el.classList.toggle('c-lang--busy', busy);
    el.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
  });
}

function collectTextNodes(): Text[] {
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP)) return NodeFilter.FILTER_REJECT;
      return node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}

async function translateText(text: string): Promise<string> {
  const cached = cache.get(text);
  if (cached) return cached;
  const result = await translator!.translate(text);
  cache.set(text, result);
  return result;
}

async function toDutch() {
  if (!api) return;
  setState('nl', true);
  try {
    translator ??= await api.create({ sourceLanguage: SOURCE, targetLanguage: TARGET });

    for (const node of collectTextNodes()) {
      if (!originalText.has(node)) originalText.set(node, node.data);
      const source = originalText.get(node)!;
      const lead = source.match(/^\s*/)?.[0] ?? '';
      const trail = source.match(/\s*$/)?.[0] ?? '';
      node.data = lead + (await translateText(source.trim())) + trail;
    }

    for (const el of document.querySelectorAll('[aria-label]')) {
      if (el.closest(SKIP)) continue;
      if (!originalAttr.has(el)) originalAttr.set(el, el.getAttribute('aria-label')!);
      el.setAttribute('aria-label', await translateText(originalAttr.get(el)!));
    }

    store('nl');
    setState('nl');
  } catch {
    toEnglish(); // er ging iets mis: veilig terug naar Engels
  }
}

function toEnglish() {
  originalText.forEach((text, node) => (node.data = text));
  originalAttr.forEach((text, el) => el.setAttribute('aria-label', text));
  store('en');
  setState('en');
}

async function init() {
  if (!api) return; // geen Translator API: knop blijft verborgen

  let availability = 'unavailable';
  try {
    availability = await api.availability({ sourceLanguage: SOURCE, targetLanguage: TARGET });
  } catch {
    return;
  }
  if (availability === 'unavailable') return;

  switches.forEach((el) => {
    el.hidden = false;
    el.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((button) => {
      button.addEventListener('click', () => {
        const lang = button.dataset.lang as Lang;
        if (lang === current) return;
        if (lang === 'nl') toDutch();
        else toEnglish();
      });
    });
  });

  // Koos de bezoeker eerder NL en is het taalmodel al gedownload? Meteen vertalen.
  if (readStored() === 'nl' && availability === 'available') toDutch();
}

init();
