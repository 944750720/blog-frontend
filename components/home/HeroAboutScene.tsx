"use client";

import { ArrowUpRight } from "lucide-react";
import {
	easeInOut,
	motion,
	useReducedMotion,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type FocusEvent, useRef } from "react";
import { Button } from "@/components/ui/button";
import { WordRotate } from "@/components/ui/word-rotate";
import { cn } from "@/lib/utils";
import {
	containerPx,
	fadeUp,
	primaryButtonClass,
	scrollSpring,
	sectionHeadingClass,
	stagger,
} from "./constants";

const ROLES = ["Frontend", "Backend", "AI Agent"];

const roleMotion = {
	initial: { opacity: 0, y: 12 },
	animate: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: -12 },
	transition: { duration: 0.35, ease: easeInOut },
};

/* Scroll timeline (0–1). The two text layers hand over back to back while the
   card is mid-flip. They do not cross-fade: on mobile they share the lower
   part of the stage and would ghost over each other. */
const FLIP: [number, number] = [0.04, 0.68];
const HERO_OUT: [number, number] = [0.08, 0.37];
const ABOUT_IN: [number, number] = [0.36, 0.68];

/* The card must clear the title at every window size, so its size and start
   position are derived from where the title block ends instead of being tuned
   separately. --card-start / --card-end are the card centre on the stage.
   Below ~420px of height on narrow screens there is no room and it collapses. */
const START_SCALE = 0.7;
const stageVars = {
	"--title-size": "clamp(2.5rem, min(24vw, 22svh, 32svh - 5rem), 14rem)",
	"--title-bottom":
		"calc(var(--header-height) + 2.5rem + var(--title-size) * 1.8 + 3.5rem)",
	"--card-room": "calc(100svh - var(--title-bottom) - 3rem)",
	"--card-height": `min(var(--card-max), var(--card-room) / ${START_SCALE})`,
	"--card-start": "calc(var(--title-bottom) + 1rem + var(--card-room) / 2)",
	"--card-drop": "calc(var(--card-start) - var(--card-end))",
} as CSSProperties;

const faceClass = "absolute inset-0 overflow-hidden rounded-md";

function CardFace({
	className,
	priority,
}: {
	className: string;
	priority?: boolean;
}) {
	return (
		<div className={cn(faceClass, className)}>
			<Image
				src="/avatar.jpg"
				alt={priority ? "CHJ" : ""}
				width={320}
				height={427}
				priority={priority}
				className="size-full object-cover"
			/>
		</div>
	);
}

export function HeroAboutScene({ year }: { year: number }) {
	const sceneRef = useRef<HTMLElement>(null);
	const reduceMotion = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: sceneRef,
		offset: ["start start", "end end"],
	});
	const progress = useSpring(scrollYProgress, scrollSpring);

	/* With reduced motion the text layers stay put, so the card waits for the title
	   to fade out and the About copy waits for the card to clear its space. */
	const flip = reduceMotion ? [HERO_OUT[1], FLIP[1]] : FLIP;
	const aboutIn = reduceMotion ? [0.6, 0.8] : ABOUT_IN;
	const eased = { ease: easeInOut };
	const cardScale = useTransform(progress, flip, [START_SCALE, 1], eased);
	const cardDrop = useTransform(progress, flip, [1, 0], eased);
	const cardY = useTransform(
		cardDrop,
		(drop) => `calc(var(--card-drop) * ${drop})`,
	);
	const cardRotateY = useTransform(
		progress,
		flip,
		[0, reduceMotion ? 0 : 180],
		eased,
	);

	const heroOpacity = useTransform(progress, HERO_OUT, [1, 0]);
	/* Together with the starting gap, this rise keeps the title clear of the card
	   until it has faded out. */
	const heroY = useTransform(progress, HERO_OUT, [
		"0svh",
		reduceMotion ? "0svh" : "-20svh",
	]);
	const aboutOpacity = useTransform(progress, aboutIn, [0, 1]);
	const aboutY = useTransform(progress, aboutIn, [reduceMotion ? 0 : 40, 0]);
	const aboutPointerEvents = useTransform(progress, (p) =>
		p > aboutIn[0] ? "auto" : "none",
	);

	/* The About copy is transparent until scrolled to, so bring it into view when
	   its link receives keyboard focus. Skip it once shown to avoid a jump. */
	const revealAbout = (event: FocusEvent<HTMLElement>) => {
		const isHidden = scrollYProgress.get() < aboutIn[1];
		if (isHidden && event.currentTarget.matches(":focus-visible")) {
			sceneRef.current?.scrollIntoView({ block: "end" });
		}
	};

	return (
		<section
			ref={sceneRef}
			aria-label="Hero and About"
			className="relative h-[210svh]"
		>
			<div
				style={stageVars}
				className={cn(
					"sticky top-0 h-svh overflow-hidden",
					// Mobile keeps the header and the About copy below the card clear.
					"[--card-end:calc(50svh-7.75rem)] [--card-max:min(32svh,100svh-26rem)]",
					"md:[--card-end:50svh] md:[--card-max:min(47svh,427px)]",
				)}
			>
				<div className="pointer-events-none absolute inset-x-0 top-(--card-end) flex h-0 items-center justify-center">
					{/* Travel lives on its own layer: with y and perspective on one element the
					   vanishing point stays at the end position and the flip looks slanted. */}
					<motion.div style={{ y: cardY }} className="will-change-transform">
						<motion.div
							style={{
								scale: cardScale,
								rotateY: cardRotateY,
								transformPerspective: 1800,
							}}
							className="relative aspect-3/4 h-(--card-height) shrink-0 transform-3d will-change-transform"
						>
							<CardFace priority className="translate-z-[5px]" />
							<CardFace className="-translate-z-[5px]" />
							{/* Card edges: keep the flip solid when seen side-on */}
							<div className="absolute inset-y-1.5 left-0 w-2.5 -translate-x-1/2 rotate-y-90 bg-card-edge" />
							<div className="absolute inset-y-1.5 right-0 w-2.5 translate-x-1/2 rotate-y-90 bg-card-edge" />
						</motion.div>
					</motion.div>
				</div>

				<motion.div
					style={{ opacity: heroOpacity, y: heroY }}
					className={cn(
						"absolute inset-0 flex flex-col pt-[calc(var(--header-height)+2.5rem)] pb-8",
						containerPx,
					)}
				>
					<motion.div
						initial="hidden"
						animate="visible"
						variants={stagger}
						className="flex flex-1 flex-col"
					>
						<h1 className="text-center font-display text-(length:--title-size) leading-[0.9] font-normal tracking-wide text-foreground uppercase">
							<motion.span variants={fadeUp} className="block">
								Software
							</motion.span>{" "}
							<motion.span variants={fadeUp} className="block">
								Engineer
							</motion.span>
						</h1>
						<motion.div variants={fadeUp} className="mt-2 text-center">
							<WordRotate
								words={ROLES}
								motionProps={roleMotion}
								className="font-display text-lg tracking-[0.2em] text-muted-foreground uppercase sm:text-2xl"
							/>
						</motion.div>
						<motion.div
							variants={fadeUp}
							className="mt-auto flex items-end justify-between text-foreground"
						>
							<p className="font-display text-2xl leading-none tracking-wide sm:text-4xl">
								&copy;{year}
							</p>
							<p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
								/Blogging Since 2024
							</p>
						</motion.div>
					</motion.div>
				</motion.div>

				<motion.div
					style={{
						opacity: aboutOpacity,
						y: aboutY,
						pointerEvents: aboutPointerEvents,
					}}
					className={cn(
						"absolute inset-0 flex items-end justify-center pb-12 md:items-center md:pb-0",
						containerPx,
					)}
				>
					<div className="grid w-full grid-cols-1 items-center gap-4 md:grid-cols-[1fr_320px_1fr] md:gap-10 lg:gap-14">
						<div className="md:text-right">
							<h2 className={cn(sectionHeadingClass, "mb-3 sm:mb-5")}>Hey!</h2>
							<p className="text-sm leading-relaxed text-pretty text-foreground/80 sm:text-base">
								我是 CHJ，一名全栈开发者与技术写作者。目前专注于 Web
								开发和开源项目，在这个博客记录我的技术探索和思考。
							</p>
						</div>

						<div aria-hidden className="hidden md:block" />

						<div className="space-y-4 md:space-y-6">
							<p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
								热爱构建现代化、高性能的 Web
								应用。多年来一直在探索前端与后端的最佳实践，并通过博客分享我的经验和见解。
							</p>
							<Button asChild className={primaryButtonClass}>
								<Link href="/blog" onFocus={revealAbout}>
									Get Started{" "}
									<ArrowUpRight aria-hidden="true" className="size-4" />
								</Link>
							</Button>
						</div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
