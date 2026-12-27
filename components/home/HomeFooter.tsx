import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { containerPx } from "./constants";

/* The page column is capped at 70rem. The clipped shadow paints the footer
   colour edge to edge without creating horizontal overflow. */
const fullBleedClass =
	"bg-footer shadow-[0_0_0_100vmax_var(--footer)] [clip-path:inset(0_-100vmax)]";

const linkClass =
	"text-footer-foreground/70 transition-colors hover:text-footer-foreground";

export function HomeFooter({ year }: { year: number }) {
	return (
		<footer
			className={cn(
				"-mx-4 text-footer-foreground sm:-mx-7 lg:-mx-10",
				fullBleedClass,
				containerPx,
			)}
		>
			<div className="grid grid-cols-1 gap-12 border-t border-transparent py-16 sm:py-20 md:grid-cols-[2fr_1fr_1fr] dark:border-foreground/15">
				<h2 className="font-display text-5xl leading-[0.95] font-normal tracking-wide uppercase sm:text-6xl lg:text-7xl">
					Building
					<br />
					Ideas Into
					<br />
					Reality.
				</h2>

				<div>
					<h3 className="mb-4 text-sm text-footer-foreground/50">
						/Quick links
					</h3>
					<nav aria-label="Quick links">
						<ul className="space-y-2">
							{siteConfig.header.menu.map((item) => (
								<li key={item.link}>
									<Link href={item.link} className={linkClass}>
										{item.title}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>

				<div>
					<h3 className="mb-4 text-sm text-footer-foreground/50">/Contact</h3>
					<a href={`mailto:${siteConfig.email}`} className={linkClass}>
						{siteConfig.email}
					</a>
				</div>
			</div>
			<div className="flex flex-col gap-3 border-t border-footer-foreground/15 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
				<span className="text-footer-foreground/60">
					&copy; {year} {siteConfig.title}
				</span>
				<div className="flex items-center gap-4">
					{siteConfig.footer.links.map((link) => (
						<Link key={link.link} href={link.link} className={linkClass}>
							{link.title}
						</Link>
					))}
				</div>
			</div>
		</footer>
	);
}
