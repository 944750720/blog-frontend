"use client";

import { motion } from "motion/react";
import { skills } from "@/lib/data/home";
import { cn } from "@/lib/utils";
import {
	containerPx,
	fadeUp,
	revealOnce,
	sectionHeadingClass,
	stagger,
} from "./constants";

export function SkillsList() {
	return (
		<motion.section
			{...revealOnce}
			variants={stagger}
			className={cn(containerPx, "py-16 sm:py-24")}
		>
			<motion.h2
				variants={fadeUp}
				className={cn(sectionHeadingClass, "mb-8 sm:mb-12")}
			>
				Skills
			</motion.h2>
			<div className="border-b border-foreground/15">
				{skills.map((skill) => (
					<motion.div
						key={skill.category}
						variants={fadeUp}
						className="grid gap-3 border-t border-foreground/15 py-6 sm:grid-cols-[2fr_3fr] sm:items-baseline sm:gap-10 sm:py-7"
					>
						<h3 className="text-lg font-medium text-foreground sm:text-xl">
							{skill.category}
						</h3>
						<ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
							{skill.tags.map((tag) => (
								<li key={tag}>{tag}</li>
							))}
						</ul>
					</motion.div>
				))}
			</div>
		</motion.section>
	);
}
