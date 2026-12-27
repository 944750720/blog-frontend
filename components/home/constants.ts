import type { Variants } from "motion/react";

export const containerPx = "px-6 sm:px-10 lg:px-16";

export const primaryButtonClass =
	"rounded-full gap-2 bg-foreground text-background hover:bg-foreground/90 dark:bg-cream-foreground dark:text-cream dark:hover:bg-cream-foreground/90";

/** Bebas Neue ships a single weight, so never pair it with font-bold (faux bold). */
export const sectionHeadingClass =
	"font-display font-normal text-5xl leading-none tracking-wide text-foreground uppercase sm:text-7xl";

/** One easing curve and one entrance for every reveal on the home page. */
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
	hidden: { opacity: 0, y: 24 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.8, ease: EASE_OUT },
	},
};

export const stagger: Variants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.09 } },
};

export const revealOnce = {
	initial: "hidden",
	whileInView: "visible",
	viewport: { once: true, margin: "0px 0px -12% 0px" },
} as const;

/** Smooths stepped wheel input at the cost of trailing the scroll by ~160ms. */
export const scrollSpring = {
	stiffness: 200,
	damping: 32,
	mass: 0.4,
	restDelta: 0.0005,
	skipInitialAnimation: true,
} as const;
