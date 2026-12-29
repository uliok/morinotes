import type { ProjectsConfig } from "@/types/projectsConfig";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 项目页行为与展示配置。
 * 项目内容数据在 `src/data/projects.ts` 中维护。
 */
export const projectsConfig: ProjectsConfig = withUserConfig("projects", {
	enable: true,
	title: "$t:projects",
	description: "$t:projectsBanner",
	categories: [
		{
			key: "android",
			label: "Android",
			icon: "material-symbols:android-rounded",
		},
		{
			key: "reverse",
			label: "Reverse",
			icon: "material-symbols:terminal-rounded",
		},
		{
			key: "linux",
			label: "Linux",
			icon: "material-symbols:dns-rounded",
		},
	],
});
