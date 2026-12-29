import type { AnnouncementConfig } from "@/types/announcementConfig";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 公告栏配置
 * 组件显示由 sidebarConfig 统一控制
 */
export const announcementConfig: AnnouncementConfig = withUserConfig(
	"announcement",
	{
		title: "公告",
		content: "博客刚开张，内容会慢慢补上 ✨",
		closable: true,
		link: {
			enable: true,
			text: "GitHub",
			url: "https://github.com/uliok",
			external: true,
		},
	},
);
