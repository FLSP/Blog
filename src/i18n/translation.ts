import { siteConfig } from "../config";
import type I18nKey from "./i18nKey";
import { en } from "./languages/en";
import { es } from "./languages/es";
import { id } from "./languages/id";
import { ja } from "./languages/ja";
import { ko } from "./languages/ko";
import { th } from "./languages/th";
import { tr } from "./languages/tr";
import { vi } from "./languages/vi";
import { zh_CN } from "./languages/zh_CN";
import { zh_TW } from "./languages/zh_TW";

export type Translation = {
	[K in I18nKey]: string;
};

const defaultTranslation = en;

const map: { [key: string]: Translation } = {
	es: es,
	en: en,
	en_us: en,
	en_gb: en,
	en_au: en,
	zh_cn: zh_CN,
	zh_tw: zh_TW,
	ja: ja,
	ja_jp: ja,
	ko: ko,
	ko_kr: ko,
	th: th,
	th_th: th,
	vi: vi,
	vi_vn: vi,
	id: id,
	tr: tr,
	tr_tr: tr,
};

export function getTranslation(lang: string): Translation {
	return map[lang.toLowerCase()] || defaultTranslation;
}

// Build-time translation (used by Astro components rendered at build).
export function i18n(key: I18nKey): string {
	const lang = siteConfig.lang || "en";
	return getTranslation(lang)[key];
}

// Runtime language switching (client side). The language chosen by the user
// is stored in localStorage; when nothing is stored the site default is used.
export const LANG_STORAGE_KEY = "siteLang";

export function getCurrentLang(): string {
	if (typeof window !== "undefined") {
		const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
		if (stored) {
			return stored;
		}
	}
	return siteConfig.lang || "en";
}

export function isChineseLang(lang: string): boolean {
	return lang.toLowerCase().startsWith("zh");
}

// Translation for the current (user-selected) language.
export function t(key: I18nKey): string {
	return getTranslation(getCurrentLang())[key];
}
