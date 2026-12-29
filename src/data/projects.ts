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
		key: "skyfire",
		title: "skyfire",
		summary: "面向《光遇》的本地性能助手，使用 Kotlin 与 Jetpack Compose 构建。",
		category: "android",
		phase: "building",
		technologies: ["Kotlin", "Jetpack Compose", "Android"],
		icon: "material-symbols:apps-rounded",
		repository: "https://github.com/sky-skyfire/skyfire",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
