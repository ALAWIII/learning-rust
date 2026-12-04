import * as path from "node:path";
import { defineConfig } from "@rspress/core";
import mermaid from "rspress-plugin-mermaid";
export default defineConfig({
	root: path.join(__dirname, "docs"),
	plugins: [mermaid()],
	title: "My Site",
	description: "A multilingual Rspress documentation site.",
	lang: "en",
	locales: [
		{
			lang: "en",
			label: "English",
			title: "My Site",
			description: "A multilingual Rspress documentation site.",
		},
	],
	themeConfig: {
		socialLinks: [
			{
				icon: "github",
				mode: "link",
				content: "https://github.com/web-infra-dev/rspress",
			},
		],
	},
});
