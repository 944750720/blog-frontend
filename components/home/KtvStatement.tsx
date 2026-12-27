"use client";

import {
	type MotionValue,
	motion,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react";
import { useRef } from "react";
import { statementWords } from "@/lib/data/home";
import { cn } from "@/lib/utils";
import { containerPx, scrollSpring } from "./constants";

const REVEAL = { start: 0.05, end: 0.85 };
/** How many words are lighting up at the same time. */
const OVERLAP = 5;
const STEP = (REVEAL.end - REVEAL.start) / (statementWords.length + OVERLAP);

function KtvWord({
	word,
	index,
	progress,
}: {
	word: string;
	index: number;
	progress: MotionValue<number>;
}) {
	const start = REVEAL.start + index * STEP;
	const opacity = useTransform(
		progress,
		[start, start + OVERLAP * STEP],
		[0.14, 1],
	);

	return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export function KtvStatement() {
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end end"],
	});
	const progress = useSpring(scrollYProgress, scrollSpring);

	return (
		<section ref={ref} aria-label="Statement" className="relative h-[180svh]">
			<div
				className={cn(
					"sticky top-0 flex h-svh items-center justify-center",
					containerPx,
				)}
			>
				<p className="max-w-4xl text-center font-(family-name:--font-crimson-pro) text-3xl leading-snug text-balance text-foreground italic sm:text-4xl lg:text-5xl">
					{statementWords.map(({ id, word }, i) => (
						<KtvWord key={id} word={word} index={i} progress={progress} />
					))}
				</p>
			</div>
		</section>
	);
}
