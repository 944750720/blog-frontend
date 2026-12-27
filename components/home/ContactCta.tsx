"use client";

import { Mail } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import {
	containerPx,
	fadeUp,
	primaryButtonClass,
	revealOnce,
	stagger,
} from "./constants";

export function ContactCta() {
	return (
		<motion.section
			{...revealOnce}
			variants={stagger}
			className={cn(containerPx, "pt-20 pb-16 sm:pt-32")}
		>
			<motion.h2
				variants={fadeUp}
				className="font-display text-7xl leading-[0.9] font-normal tracking-wide text-foreground uppercase sm:text-8xl lg:text-9xl"
			>
				Let&apos;s talk.
			</motion.h2>
			<motion.p
				variants={fadeUp}
				className="mt-5 max-w-lg leading-relaxed text-muted-foreground"
			>
				Available for remote work and freelance projects. Let&apos;s discuss how
				I can help with your project.
			</motion.p>
			<motion.div variants={fadeUp} className="mt-8">
				<Button asChild className={primaryButtonClass}>
					<a href={`mailto:${siteConfig.email}`}>
						<Mail aria-hidden="true" className="size-4" /> Get in Touch
					</a>
				</Button>
			</motion.div>
		</motion.section>
	);
}
