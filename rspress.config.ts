import * as path from "node:path";
import { defineConfig } from "@rspress/core";
import mermaid from "rspress-plugin-mermaid";
export default defineConfig({
	root: path.join(__dirname, "docs"),
	plugins: [
		mermaid({
			mermaidConfig: {
				// Increase base font size to make text & boxes larger relative to the diagram width
				themeVariables: {
					fontSize: "18px",
				},
				flowchart: {
					htmlLabels: true,
					// Keep the SVG constrained to the article width (prevents page horizontal scroll)
					useMaxWidth: true,
					// Wrap text onto new lines inside narrower boxes so text stays large & readable
					wrappingWidth: 200,
					padding: 16,
					diagramPadding: 12,
					// Tighter spacing gives nodes more horizontal room to stay large
					nodeSpacing: 32,
					rankSpacing: 44,
				},
				themeCSS: `
          .node foreignObject,
          .edgeLabel foreignObject {
            overflow: visible !important;
          }
          .nodeLabel,
          .edgeLabel {
            line-height: 1.35 !important;
            white-space: normal !important;
            overflow-wrap: break-word !important;
          }
        `,
			},
		}),
	],
	globalUIComponents: [path.join(__dirname, "theme/MermaidPanZoom.tsx")],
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
