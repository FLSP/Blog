import type I18nKey from "./i18nKey";
import {
	LANG_STORAGE_KEY,
	getCurrentLang,
	getTranslation,
	isChineseLang,
} from "./translation";

// Elements marked with data-i18n="<key>" get their text replaced by the
// translation of <key> in the current language.
// Elements marked with data-i18n-attr="<attribute>:<key>" get that attribute
// replaced (e.g. data-i18n-attr="placeholder:search").
export function applyLanguage(root: ParentNode = document): void {
	const dict = getTranslation(getCurrentLang());

	root.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
		const text = dict[el.dataset.i18n as I18nKey];
		if (text !== undefined && el.textContent !== text) {
			el.textContent = text;
		}
	});

	root.querySelectorAll<HTMLElement>("[data-i18n-attr]").forEach((el) => {
		const spec = el.dataset.i18nAttr || "";
		const sep = spec.indexOf(":");
		if (sep < 0) return;
		const attr = spec.slice(0, sep);
		const text = dict[spec.slice(sep + 1) as I18nKey];
		if (text !== undefined && el.getAttribute(attr) !== text) {
			el.setAttribute(attr, text);
		}
	});

	// Content authored in several languages (e.g. the About page) is marked with
	// data-lang-section="zh" or "en" and only the matching section is shown.
	const zh = isChineseLang(getCurrentLang());
	root.querySelectorAll<HTMLElement>("[data-lang-section]").forEach((el) => {
		el.hidden = (el.dataset.langSection === "zh") !== zh;
	});

	document.documentElement.lang = isChineseLang(getCurrentLang()) ? "zh-CN" : "en";
}

export function toggleLanguage(): void {
	const next = isChineseLang(getCurrentLang()) ? "en" : "zh_CN";
	localStorage.setItem(LANG_STORAGE_KEY, next);
	applyLanguage();
}

export function initLanguage(): void {
	// Click handling via delegation so it keeps working after swup page transitions.
	document.addEventListener("click", (event) => {
		const target = event.target;
		if (target instanceof Element && target.closest("#lang-switch")) {
			toggleLanguage();
		}
	});

	applyLanguage();

	// Re-apply to any newly inserted content (page transitions, client-only Svelte components).
	const observer = new MutationObserver(() => applyLanguage());
	observer.observe(document.body, { childList: true, subtree: true });
}
