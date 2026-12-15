import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/site";

export default function Imprint() {
	return (
		<>
			<PageHeader lead="Rechtliche Angaben gemäß §5 TMG sowie Informationen zu unserer Organisation und den verantwortlichen Personen." title="Impressum" />

			<div className="pb-16">
				<div className="prose-links mx-auto max-w-[1120px] px-4 sm:px-6 [&>div]:max-w-3xl">
					<div className="space-y-10">
						{/* Verein Section */}
						<section className="scroll-mt-20">
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Verein
							</h2>
							<div className="">
								<p className="mb-2 font-semibold text-ink">
									Open Source @ TUM e.V.
								</p>
								<div className="text-ink-2">
									<p className="mb-2">Vertreten durch:</p>
									<ul className="list-disc list-inside space-y-1 ml-4">
										<li>Frank Elsinga (1. Vorsitzender)</li>
										<li>Joscha Henningsen (2. Vorsitzender)</li>
									</ul>
								</div>
							</div>
						</section>

						{/* Campus App Section */}
						<section className="scroll-mt-20">
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Campus App
							</h2>
							<div className="text-ink-2 space-y-3">
								<p>
									Die Campus App wurde von Studierenden in Kooperation und unter
									Leitung des Lehrstuhls für Betriebssysteme erstellt.
								</p>
								<p>
									Für alle Anliegen erreichen Sie den Support unter:{" "}
									<a href="mailto:app at tum.de">app at tum dot de</a>
								</p>
								<p>
									Aktuelle Projektleitung erfolgt durch Jakob Körber. Die
									Entwicklung erfolgt primär durch Freiwillige und wird
									öffentlich auf
									<a
										className="mx-1 font-medium text-brand-ink underline underline-offset-2"
										href="https://github.com/TUM-Dev"
										rel="noopener noreferrer"
										target="_blank"
									>
										GitHub
									</a>
									durchgeführt, wo auch der Quelltext für alle Projekte zur
									Einsicht bereit liegt.
								</p>
							</div>
						</section>

						{/* Schirmherr Section */}
						<section className="scroll-mt-20">
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Schirmherr
							</h2>
							<div className="text-ink-2">
								<p className="mb-1">Senior Vice President Digitalization and IT Systems</p>
								<ul className="list-disc list-inside space-y-1 ml-4">
									<li>Dr.-Ing. Alexander Braun</li>
								</ul>
							</div>
							<div className="text-ink-2">
								<p className="mb-1">TUM Informatik F13 - Lehrstuhl/Fachgebiet für Betriebssysteme</p>
								<ul className="list-disc list-inside space-y-1 ml-4">
									<li>Prof. Dr. Uwe Baumgarten (Emeritus)</li>
									<li>Prof. Dr. Peter Paul Spies (Emeritus)</li>
								</ul>
							</div>
						</section>

						{/* Contact Section */}
						<section className="scroll-mt-20">
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Kontakt aufnehmen
							</h2>
							<div className="text-ink-2 space-y-4">
								<p>
									Falls Sie mit uns in Verbindung treten möchten, können Sie das
									Kontaktformular verwenden oder eine E-Mail an leads (at) tum.dev.
								</p>

								<div className="border-l-2 border-line pl-4">
									<p className="mb-2 font-semibold text-ink">
										Open Source @ TUM e.V.<br />
										c/o Florian Schmidt<br />
										Richard Wagner Straße 1<br />
										80333 München<br />
										Deutschland
									</p>
								</div>
							</div>
						</section>
					</div>
				</div>
			</div>
		</>
	);
}
