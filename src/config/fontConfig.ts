import type { FontConfig, ResolvedFontOptions } from "../types/fontConfig.ts";
import { withUserConfig } from "../utils/config-overlay.ts";
import { resolveFontOptions as resolve } from "../utils/font-options.ts";

/**
 * 纯系统字体模式：不打包任何自定义字体，直接使用访客设备自带字体。
 */
export const fontConfig: FontConfig = withUserConfig("font", {
	mode: "system",
	fontFamilies: [],
	subsetting: {
		enable: false,
		includeContent: false,
		includeI18n: false,
		includeConfig: false,
		includeCommon: false,
		allowRemoteText: false,
	},
	budget: {
		maxTotalBytes: 6 * 1024 * 1024,
		maxFamilyBytes: 4 * 1024 * 1024,
	},
});

/** 经过校验与标准化处理后的字体配置对象，由 Astro 模板与 CSS 消费 */
export const resolvedFontOptions: ResolvedFontOptions = resolve(fontConfig);

/** 字体配置解析与校验函数 */
export const resolveFontOptions: (config: FontConfig) => ResolvedFontOptions =
	resolve;
