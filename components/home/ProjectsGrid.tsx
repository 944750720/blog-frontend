"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { projects } from "@/lib/data/home";
import { cn } from "@/lib/utils";
import {
	containerPx,
	fadeUp,
	revealOnce,
	sectionHeadingClass,
	stagger,
} from "./constants";

export function ProjectsGrid() {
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
				Featured
			</motion.h2>
			<div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
				{projects.map((project) => (
					<motion.article key={project.title} variants={fadeUp}>
						<Link href={project.href} className="group block">
							<div
								className={cn(
									"relative aspect-4/3 overflow-hidden rounded-xl",
									project.color,
								)}
							>
								<span
									aria-hidden="true"
									className="absolute -bottom-[0.12em] left-5 font-display text-[clamp(9rem,22vw,17rem)] leading-none text-foreground/10 transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none"
								>
									{project.title.charAt(0)}
								</span>
							</div>
							<div className="mt-4 flex items-start justify-between gap-4">
								<div>
									<h3 className="text-xl font-medium text-foreground">
										{project.title}
									</h3>
									<p className="mt-1 text-sm text-muted-foreground">
										{project.subtitle}
									</p>
								</div>
								<ArrowUpRight
									aria-hidden="true"
									className="mt-1 size-5 shrink-0 text-muted-foreground transition-[translate,color] duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
								/>
							</div>
						</Link>
					</motion.article>
				))}
			</div>
		</motion.section>
	);
}
