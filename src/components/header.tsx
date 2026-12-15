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
		"inline-flex h-9 items-center rounded-ui px-2.5 text-[14.5px]",
		isActive
			? "font-semibold text-ink underline decoration-[1.5px] underline-offset-[6px]"
			: "text-ink-2 hover:bg-surface hover:text-ink",
	);

export const Header = () => {
	const [open, setOpen] = useState(false);
	const location = useLocation();

	// close the mobile menu on navigation
	// biome-ignore lint/correctness/useExhaustiveDependencies: run on route change
	useEffect(() => setOpen(false), [location.pathname]);

	return (
		<header className="border-b border-line bg-page">
			<Container className="flex h-[60px] items-center justify-between gap-4">
				<Link aria-label="Open Source @ TUM, zur Startseite" className="shrink-0" to="/">
					<Logo height={40} />
				</Link>
				<nav aria-label="Hauptnavigation" className="hidden items-center gap-0.5 lg:flex">
					{NAV.map((item) => (
						<NavLink className={navLinkClass} key={item.to} to={item.to}>
							{item.label}
						</NavLink>
					))}
				</nav>
				<div className="flex items-center gap-1">
					<ThemeToggle />
					<Btn className="ml-1 hidden h-9 px-3.5 sm:inline-flex" to="/#einstieg">
						Mitmachen
					</Btn>
					<button
						aria-controls="mobile-nav"
						aria-expanded={open}
						aria-label={open ? "Menü schließen" : "Menü öffnen"}
						className="inline-flex size-9 items-center justify-center rounded-ui text-ink hover:bg-surface lg:hidden"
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
					className="border-t border-line bg-page pb-5 lg:hidden"
					id="mobile-nav"
				>
					<Container className="grid">
						{NAV.map((item) => (
							<NavLink
								className={({ isActive }) =>
									cn(
										"border-b border-line py-3 text-base",
										isActive ? "font-semibold text-ink" : "text-ink-2",
									)
								}
								key={item.to}
								to={item.to}
							>
								{item.label}
							</NavLink>
						))}
						<Btn className="mt-4 w-full" to="/#einstieg">
							Mitmachen
						</Btn>
					</Container>
				</nav>
			)}
		</header>
	);
};
