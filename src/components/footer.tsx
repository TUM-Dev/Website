import { Link } from "react-router-dom";
import { Container, LINKS } from "./site";

const LINKS_LIST = [
	{ label: "Projekte", to: "/mitmachen" },
	{ label: "Campus App", to: "/apps" },
	{ label: "Über uns", to: "/about" },
	{ label: "Verein", to: "/verein-beitreten" },
	{ label: "Kontakt", to: "/contact" },
	{ href: LINKS.github, label: "GitHub" },
	{ href: LINKS.newsletter, label: "Newsletter" },
	{ label: "Impressum", to: "/imprint" },
	{ label: "Datenschutz", to: "/privacy" },
];

export const Footer = () => (
	<footer className="bg-surface py-6 text-sm text-ink-3 sm:pb-8">
		<Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
			<p>
				Open Source @ TUM e.V. ·{" "}
				<a
					className="text-ink-2 underline hover:text-ink"
					href="https://www.sv.tum.de/sv/hochschulgruppen/"
					rel="noopener noreferrer"
					target="_blank"
				>
					Hochschulgruppe
				</a>{" "}
				an der TUM ·{" "}
				<a className="text-ink-2 underline hover:text-ink" href={LINKS.mail}>
					app@tum.de
				</a>
			</p>
			<ul className="flex flex-wrap gap-x-5 gap-y-1">
				{LINKS_LIST.map((l) => (
					<li key={l.label}>
						{"to" in l && l.to ? (
							<Link className="text-ink-2 underline hover:text-ink" to={l.to}>
								{l.label}
							</Link>
						) : (
							<a
								className="text-ink-2 underline hover:text-ink"
								href={"href" in l ? l.href : undefined}
								rel="noopener noreferrer"
								target="_blank"
							>
								{l.label}
							</a>
						)}
					</li>
				))}
			</ul>
		</Container>
	</footer>
);
