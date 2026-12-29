/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "m6forge",
		title: "m6forge",
		summary:
			"面向荣耀 Magic6 Pro 的动态 LKM 提权框架，覆盖多档 MagicOS 11 内核。",
		category: "android",
		phase: "building",
		technologies: ["Kotlin", "C", "Android Kernel", "LKM"],
		icon: "material-symbols:terminal-rounded",
		featured: true,
		year: "2026",
	},
	{
		key: "ko-dynpatch",
		title: "ko-dynpatch",
		summary: "内核模块动态补丁工具，用于跨内核构建适配 ABI 与符号偏移。",
		category: "android",
		phase: "building",
		technologies: ["Python", "C", "ELF"],
		icon: "material-symbols:extension-outline-rounded",
		year: "2026",
	},
	{
		key: "fdsky-reverse",
		title: "FdVoyeurism-Sky Reverse",
		summary:
			"FdVoyeurism-Sky 逆向工程：协议分析、授权流程研究与 LSPosed 模块。",
		category: "reverse",
		phase: "building",
		technologies: ["JADX", "Frida", "LSPosed", "Kotlin"],
		icon: "material-symbols:search-rounded",
		year: "2026",
	},
	{
		key: "shorin-arch",
		title: "shorin-arch",
		summary: "自建的 Arch Linux 个人软件源，提供自己打包的工具与补丁。",
		category: "linux",
		phase: "shipped",
		technologies: ["Arch Linux", "PKGBUILD", "Nginx"],
		icon: "material-symbols:dns-rounded",
		website: "https://repo.shorin.xyz",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
