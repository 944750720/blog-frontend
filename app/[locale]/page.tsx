import { Rss } from "lucide-react";
import { ContactCta } from "@/components/home/ContactCta";
import { containerPx } from "@/components/home/constants";
import { HeroAboutScene } from "@/components/home/HeroAboutScene";
import { KtvStatement } from "@/components/home/KtvStatement";
import { ProjectsGrid } from "@/components/home/ProjectsGrid";
import { SkillsList } from "@/components/home/SkillsList";
import { GithubIcon } from "@/components/icons/lucide-github";
import MotionProvider from "@/components/providers/MotionProvider";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export default function Home() {
	return (
		<MotionProvider>
			<div className="-mx-4 -mt-(--header-height) sm:-mx-7 lg:-mx-10">
				<HeroAboutScene year={new Date().getFullYear()} />
				<KtvStatement />
				<SkillsList />
				<ProjectsGrid />
				<ContactCta />

				{/* Social Icons */}
				<nav aria-label="Social links" className={cn(containerPx, "pb-16")}>
					<div className="flex items-center gap-4">
						{siteConfig.footer.social.github && (
							<a
								href={siteConfig.footer.social.github}
								target="_blank"
								rel="noopener noreferrer"
								className="text-muted-foreground hover:text-foreground transition-colors"
								aria-label="GitHub"
							>
								<GithubIcon className="size-5" />
							</a>
						)}
						<a
							href="/blog"
							className="text-muted-foreground hover:text-foreground transition-colors"
							aria-label="RSS Feed"
						>
							<Rss className="size-5" />
						</a>
					</div>
				</nav>
			</div>
		</MotionProvider>
	);
}
