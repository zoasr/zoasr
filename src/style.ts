import sass from "https://deno.land/x/denosass@1.0.6/mod.ts";

const indent = (css: string) => {
	return css.replaceAll(/^(.+)$/gm, "\t\t\t\t$1");
};

/*
Hallmark · v2.0.0 · theme: custom · idea: "The profile read as a file: a quiet header, one sentence, and a year of commits as the only picture." · vibe: quiet navy file view · paper: GitHub ground, transparent · display: system sans · accent: PFP navy · genre: technical · posture: restrained · job: hire, links in the hero · shape: file view, top bar, right-set intro, full-bleed contribution grid, type-only work index · signature: the real 2,846-contribution year drawn as navy cells, plus the verified npm figures · imagery: none, the contribution data is the picture · motion: one staggered settle, a 53-column dot cascade, a six-beat caret, one breathing index, by request
Hallmark pre-emit critique: P5 H5 E4 S4 R4 V4 · weakest: E, PFP navy on near-black is the reference's own posture; the real contribution count and the two verified npm figures keep it a record rather than a mood
Hallmark · waive 1 · 27 names the three loops; Alive is the user's chosen motion, reduced-motion removes every one
Hallmark · waive 2 · 46a is cleared: 2,846 is the viewer's last-12-month total and 502 is the sum of the three @lastfm-viewer packages, both fetched at build, not invented
*/

const varsLight = indent(`
/* Hallmark · v2.0.0 · Navy file view · light: PFP navy ink on GitHub paper, brand-blue signal · the contribution grid carries the colour */
:root {
	--color-ink: oklch(12.3% 0.073 264.1);
	--color-ink-2: oklch(31.5% 0.089 272.6);
	--color-muted: oklch(47.6% 0.103 273.1);
	--color-accent: oklch(41.0% 0.240 266.6);
	--color-focus: oklch(41.0% 0.240 266.6);
	--color-dot-0: oklch(94.4% 0.016 274.8);
	--color-dot-1: oklch(87.3% 0.040 272.9);
	--color-dot-2: oklch(75.2% 0.080 274.8);
	--color-dot-3: oklch(59.8% 0.129 273.7);
	--color-dot-4: oklch(47.8% 0.187 270.9);
	--font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
	--text-meta: 12px;
	--text-body: 14px;
	--text-name: 18px;
	--text-intro: 22px;
	--space-2xs: 4px;
	--space-xs: 8px;
	--space-sm: 12px;
	--space-md: 16px;
	--space-lg: 28px;
	--space-xl: 56px;
	--radius-dot: 2px;
	--dur-settle: 700ms;
	--dur-column: 900ms;
	--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
	--stagger-settle: 90ms;
	--stagger-column: 18ms;
}
`);

const varsDark = indent(`
/* Hallmark · v2.0.0 · Navy file view · dark: white ink on charcoal and PFP navy, tinted navy signal · the contribution grid carries the colour */
:root {
	--color-ink: oklch(100% 0 0);
	--color-ink-2: oklch(90.5% 0.036 277.0);
	--color-muted: oklch(74.3% 0.095 275.1);
	--color-accent: oklch(68.9% 0.164 274.0);
	--color-focus: oklch(68.9% 0.164 274.0);
	--color-dot-0: oklch(25.1% 0.068 272.3);
	--color-dot-1: oklch(31.5% 0.089 272.6);
	--color-dot-2: oklch(42.5% 0.120 271.6);
	--color-dot-3: oklch(57.3% 0.150 271.7);
	--color-dot-4: oklch(68.9% 0.164 274.0);
	--font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
	--text-meta: 12px;
	--text-body: 14px;
	--text-name: 18px;
	--text-intro: 22px;
	--space-2xs: 4px;
	--space-xs: 8px;
	--space-sm: 12px;
	--space-md: 16px;
	--space-lg: 28px;
	--space-xl: 56px;
	--radius-dot: 2px;
	--dur-settle: 700ms;
	--dur-column: 900ms;
	--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
	--stagger-settle: 90ms;
	--stagger-column: 18ms;
}
`);

export const compileStyles = (sassFile: string) => {
	const compiler = sass(sassFile, {
		style: "compressed",
	});
	const css = compiler.to_string();

	const indentedCss = indent(css as string);

	return { indentedCss, varsLight, varsDark };
};
