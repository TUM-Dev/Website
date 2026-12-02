import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Logo } from "./logos/logo";
import { Btn, Container } from "./site";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
	{ label: "Projekte", to: "/mitmachen" },
	{ label: "Campus App", to: "/apps" },
	{ label: "Über uns", to: "/about" },
	{ label: "Verein", to: "/verein-beitreten" },
	{ label: "Kontakt", to: "/contact" },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
	cn(
		"rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors",
		isActive ? "bg-tile text-ink" : "text-ink-2 hover:bg-tile hover:text-ink",
	);

export const Header = () => {
	const [open, setOpen] = useState(false);
	const location = useLocation();

	// close the mobile menu on navigation
	// biome-ignore lint/correctness/useExhaustiveDependencies: run on route change
	useEffect(() => setOpen(false), [location.pathname]);

	return (
		<header className="sticky top-0 z-50 bg-surface/85 backdrop-blur-md">
			<Container className="flex h-16 items-center justify-between gap-4">
				<Link aria-label="Open Source @ TUM – Startseite" className="shrink-0" to="/">
					<Logo height={44} />
				</Link>
				<nav aria-label="Hauptnavigation" className="hidden items-center gap-1 lg:flex">
					{NAV.map((item) => (
						<NavLink className={navLinkClass} key={item.to} to={item.to}>
							{item.label}
						</NavLink>
					))}
				</nav>
				<div className="flex items-center gap-2">
					<ThemeToggle />
					<Btn className="hidden min-h-10 px-4 sm:inline-flex" to="/#einstieg">
						Mitmachen
					</Btn>
					<button
						aria-controls="mobile-nav"
						aria-expanded={open}
						aria-label={open ? "Menü schließen" : "Menü öffnen"}
						className="inline-flex size-10 items-center justify-center rounded-full bg-tile text-ink lg:hidden"
						onClick={() => setOpen((o) => !o)}
						type="button"
					>
						{open ? <X className="size-5" /> : <Menu className="size-5" />}
					</button>
				</div>
			</Container>
			{open && (
				<nav
					aria-label="Hauptnavigation"
					className="bg-surface pb-6 lg:hidden"
					id="mobile-nav"
				>
					<Container className="grid gap-1">
						{NAV.map((item) => (
							<NavLink
								className={({ isActive }) =>
									cn(
										"rounded-tile px-4 py-3 text-lg font-semibold font-display",
										isActive ? "bg-tile text-ink" : "text-ink-2",
									)
								}
								key={item.to}
								to={item.to}
							>
								{item.label}
							</NavLink>
						))}
						<Btn className="mt-3 w-full" to="/#einstieg">
							Mitmachen
						</Btn>
					</Container>
				</nav>
			)}
		</header>
	);
};
