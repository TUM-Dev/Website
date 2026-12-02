import { Mail } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Btn, Container, Eyebrow, LINKS } from "@/components/site";

export default function NotFoundPage() {
	const { pathname } = useLocation();
	return (
		<Container className="py-14 sm:py-20">
			<div className="grid items-stretch gap-4 lg:grid-cols-2">
				<div className="rounded-card bg-surface p-6 sm:p-10">
					<Eyebrow>fehler 404</Eyebrow>
					<h1 className="mt-3 text-4xl leading-tight font-extrabold sm:text-5xl">
						Diese Seite gibt es nicht.
					</h1>
					<p className="mt-4 max-w-md text-lg leading-relaxed text-ink-2">
						Vielleicht ein alter Link – oder wir haben einen Fehler gemacht. Sag uns gern
						Bescheid, dann reparieren wir das.
					</p>
					<div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
						<Btn to="/">Zur Startseite</Btn>
						<Btn href={LINKS.mail} variant="secondary">
							<Mail /> app@tum.de
						</Btn>
					</div>
				</div>
				<div
					aria-hidden
					className="flex flex-col justify-between gap-10 rounded-card bg-band p-6 font-mono text-[15px] leading-relaxed text-band-ink sm:p-10"
				>
					<div className="break-all">
						<p>
							<span className="text-accent-hi">$</span> cd {pathname}
						</p>
						<p>bash: cd: {pathname}: No such file or directory</p>
						<p>
							<span className="text-accent-hi">$</span> git blame
						</p>
						<p className="text-band-figure">wir, vermutlich.</p>
					</div>
					<p className="num text-[7rem] leading-none font-semibold text-accent-hi sm:text-[9rem]">
						404
					</p>
				</div>
			</div>
		</Container>
	);
}
