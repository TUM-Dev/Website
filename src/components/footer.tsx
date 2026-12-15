import { Link } from "react-router-dom";
import { Logo } from "./logos/logo";
import { Container, LINKS } from "./site";

type FooterLink = { label: string; to?: string; href?: string };

const GROUPS: { title: string; links: FooterLink[] }[] = [
	{
		links: [
			{ label: "Projekte", to: "/mitmachen" },
			{ label: "Campus App", to: "/apps" },
			{ label: "Über uns", to: "/about" },
			{ label: "Verein", to: "/verein-beitreten" },
		],
		title: "Seiten",
	},
	{
		links: [
			{ href: LINKS.mail, label: "app@tum.de" },
			{ href: LINKS.github, label: "GitHub" },
			{ href: LINKS.newsletter, label: "Newsletter" },
			{ label: "Kontakt", to: "/contact" },
		],
		title: "Kontakt",
	},
	{
		links: [
			{ label: "Impressum", to: "/imprint" },
			{ label: "Datenschutz", to: "/privacy" },
		],
		title: "Rechtliches",
	},
];

const linkClass = "text-ink-2 hover:text-ink hover:underline";

export const Footer = () => (
	<footer className="bg-surface py-10 text-sm text-ink-3">
		<Container className="grid gap-8 md:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
			<div className="max-w-sm">
				<Logo height={36} />
				<p className="mt-3">
					Open Source @ TUM e.V., studentische{" "}
					<a
						className="text-ink-2 underline hover:text-ink"
						href="https://www.sv.tum.de/sv/hochschulgruppen/"
						rel="noopener noreferrer"
						target="_blank"
					>
						Hochschulgruppe
					</a>{" "}
					an der TUM. Coding Night meist abends in der Karlstraße 45, 5. Stock.
				</p>
			</div>
			{GROUPS.map((g) => (
				<div key={g.title}>
					<p className="font-semibold text-ink">{g.title}</p>
					<ul className="mt-2 space-y-1">
						{g.links.map((l) => (
							<li key={l.label}>
								{l.to ? (
									<Link className={linkClass} to={l.to}>
										{l.label}
									</Link>
								) : (
									<a
										className={linkClass}
										href={l.href}
										{...(l.href?.startsWith("http")
											? { rel: "noopener noreferrer", target: "_blank" }
											: {})}
									>
										{l.label}
									</a>
								)}
							</li>
						))}
					</ul>
				</div>
			))}
		</Container>
	</footer>
);
