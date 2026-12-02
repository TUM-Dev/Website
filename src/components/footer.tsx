import { Link } from "react-router-dom";
import { Logo } from "./logos/logo";
import { Container, Eyebrow, LINKS } from "./site";

const COLUMNS = [
	{
		links: [
			{ label: "Projekte", to: "/mitmachen" },
			{ label: "Campus App", to: "/apps" },
			{ label: "Über uns", to: "/about" },
			{ label: "Verein beitreten", to: "/verein-beitreten" },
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

export const Footer = () => (
	<footer className="bg-surface">
		<Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
			<div>
				<Logo height={44} />
				<p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-3">
					Open Source @ TUM e.V. – studentische{" "}
					<a
						className="underline decoration-ink-3/40 underline-offset-2 hover:text-ink"
						href="https://www.sv.tum.de/sv/hochschulgruppen/"
						rel="noopener noreferrer"
						target="_blank"
					>
						Hochschulgruppe
					</a>{" "}
					an der Technischen Universität München.
				</p>
			</div>
			{COLUMNS.map((col) => (
				<div key={col.title}>
					<Eyebrow className="text-ink-3">{col.title}</Eyebrow>
					<ul className="mt-4 space-y-2.5 text-[15px]">
						{col.links.map((l) => (
							<li key={l.label}>
								{"to" in l && l.to ? (
									<Link className="text-ink-2 hover:text-brand-ink" to={l.to}>
										{l.label}
									</Link>
								) : (
									<a
										className="text-ink-2 hover:text-brand-ink"
										href={"href" in l ? l.href : undefined}
										{...("href" in l && l.href?.startsWith("http")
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
