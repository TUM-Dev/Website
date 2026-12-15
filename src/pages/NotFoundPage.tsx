import { Link, useLocation } from "react-router-dom";
import { Btn, Container, LINKS } from "@/components/site";

const PAGES = [
	{ label: "Projekte", to: "/mitmachen" },
	{ label: "Campus App", to: "/apps" },
	{ label: "Über uns", to: "/about" },
	{ label: "Kontakt", to: "/contact" },
];

export default function NotFoundPage() {
	const { pathname } = useLocation();
	return (
		<Container className="pt-10 pb-16 sm:pt-14">
			<p className="text-sm text-ink-3">Fehler 404</p>
			<h1 className="mt-2 text-[30px] leading-tight font-extrabold sm:text-[40px]">
				Diese Seite gibt es nicht
			</h1>
			<p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
				Unter <code className="font-mono text-ink break-all">{pathname}</code> liegt nichts.
				Vielleicht ein alter Link. <code className="font-mono text-ink">git blame</code> sagt:
				wir, vermutlich. Sag uns gern Bescheid unter{" "}
				<a className="text-brand-ink underline" href={LINKS.mail}>
					app@tum.de
				</a>
				.
			</p>
			<div className="mt-6">
				<Btn to="/">Zur Startseite</Btn>
			</div>
			<ul className="mt-10 max-w-md border-t-[1.5px] border-rule">
				{PAGES.map((p) => (
					<li className="border-b border-line" key={p.to}>
						<Link className="block py-2.5 text-ink hover:text-brand-ink hover:underline" to={p.to}>
							{p.label}
						</Link>
					</li>
				))}
			</ul>
		</Container>
	);
}
