/**
 * 侧边栏布局配置（数据驱动编排）。
 *
 * - arrangement: "single" 单栏 | "dual" 双栏（副栏在右侧）
 * - side: 主栏物理位置（"left" | "right"）
 * - components: 各 widget 的开关、位置与显示页面
 *
 * 类型定义见 src/types/sidebarConfig.ts。
 */
import type { SidebarConfig } from "@/types/sidebarConfig";
import { withUserConfig } from "../utils/config-overlay.ts";

export const sidebarConfig: SidebarConfig = withUserConfig("sidebar", {
	enable: true,
	arrangement: "dual",
	side: "left",
	components: [
		{ type: "profile", enable: true, slot: "top" },
		{ type: "announcement", enable: true, slot: "top", pages: ["home"] },
		{
			type: "categories",
			enable: true,
			slot: "sticky",
			collapseAfter: 5,
			pages: ["home", "archive", "projects", "about", "post"],
		},
		{
			type: "tags",
			enable: true,
			slot: "sticky",
			collapseAfter: 6,
			pages: ["home", "archive", "projects", "about", "post"],
		},
		{
			type: "stats",
			enable: true,
			slot: "top",
			column: "secondary",
			pages: ["home", "archive", "categories", "tags"],
		},
		{ type: "calendar", enable: true, slot: "top", column: "secondary" },
		{
			type: "toc",
			enable: true,
			slot: "sticky",
			column: "secondary",
			pages: ["post"],
		},
	],
});
