import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/site";

export default function DataProtection() {
	return (
		<>
			<PageHeader lead="Wie wir mit deinen Daten umgehen: was wir erfassen, wofür wir es verwenden und wie wir es schützen." title="Datenschutzerklärung" />

			<div className="pb-16">
				<div className="prose-links mx-auto max-w-[1120px] px-4 sm:px-6 [&>div]:max-w-3xl">
					<div className="space-y-10">
						{/* Verantwortlicher Section */}
						<section
							className="scroll-mt-20"
							id="verantwortlicher"
						>
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Verantwortlicher
							</h2>
							<div className="space-y-3">
								<p className="text-ink-2">
									Verantwortlich für die Datenverarbeitung im Sinne der
									Datenschutz-Grundverordnung (DSGVO) ist:
								</p>
								<div className="border-l-2 border-line pl-4">
									<address className="text-ink-2 not-italic">
										<div className="space-y-1">
											<p className="font-semibold text-ink">
												OpenSource @ TUM e.V.
											</p>
											<p>
												<span className="font-medium">E-Mail:</span> app at tum
												dot de
											</p>
											<p>
												<span className="font-medium">Hosting:</span> Die Server
												werden vom <strong>Leibniz-Rechenzentrum (LRZ)</strong>{" "}
												in Deutschland betrieben.
											</p>
										</div>
									</address>
								</div>
							</div>
						</section>

						{/* Erhobene Daten Section */}
						<section className="scroll-mt-20" id="daten">
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Erhobene Daten
							</h2>

							<div className="space-y-6">
								<article className="border-l-2 border-line pl-4">
									<h3 className="mb-2 text-[17px] font-bold text-ink">
										a) Technische Basisinformationen
									</h3>
									<div className="space-y-4">
										<p className="text-ink-2">
											Beim Start und während der Nutzung der App werden folgende
											technische Informationen erhoben:
										</p>
										<ul className="list-disc list-inside space-y-2 ml-4 text-ink-2">
											<li>Betriebssystem-Version (z. B. Android-Version)</li>
											<li>App-Version</li>
											<li>API-Zugriffe und App-Funktionalitäten</li>
											<li>Geräteinformationen (z. B. Hersteller, Modell)</li>
											<li>Verbindung zu Internet/Server</li>
										</ul>
										<p className="text-ink-2">
											Diese Daten dienen ausschließlich zur Sicherstellung des
											technischen Betriebs, zur Fehleranalyse und zur
											Verbesserung der App.
										</p>
										<div className="border-l-2 border-brand pl-4">
											<div className="flex">
												<AlertCircle className="mt-0.5 mr-2 size-5 shrink-0 text-brand-ink" />
												<div>
													<p className="text-sm text-ink">
														<strong>Hinweis:</strong> Auch Google (als Betreiber
														des Play Store) kann unabhängig von uns Daten im
														Rahmen der App-Installation und -Nutzung erheben.
														Bitte beachten Sie hierzu die{" "}
														<a
															className="font-medium text-brand-ink underline underline-offset-2"
															href="https://policies.google.com/privacy?hl=de"
														>
															Datenschutzbestimmungen von Google
														</a>
														.
													</p>
												</div>
											</div>
										</div>
									</div>
								</article>

								<article className="border-l-2 border-line pl-4">
									<h3 className="mb-2 text-[17px] font-bold text-ink">
										b) Anonyme Nutzungsdaten
									</h3>
									<p className="text-ink-2">
										Zur Optimierung der App erfassen wir anonymisierte
										Informationen über die Nutzung einzelner Funktionen.
										Beispielsweise wird registriert, wie häufig bestimmte
										Bereiche oder Schnittstellen der App verwendet werden. Eine
										Identifizierung einzelner Nutzer ist dabei nicht möglich.
									</p>
								</article>

								<article className="border-l-2 border-line pl-4">
									<h3 className="mb-2 text-[17px] font-bold text-ink">
										c) Fehler- und Absturzberichte (Firebase Crashlytics)
									</h3>
									<div className="space-y-4">
										<p className="text-ink-2">
											Zur Analyse von App-Abstürzen verwenden wir{" "}
											<strong>Firebase Crashlytics</strong>, einen Dienst von:
										</p>
										<div className="border-l-2 border-line pl-4">
											<address className="text-ink-2 not-italic text-sm">
												<div className="space-y-1">
													<p className="font-medium">Google Ireland Ltd.</p>
													<p>
														Google Building Gordon House, Barrow Street, Dublin
														4, Irland
													</p>
												</div>
											</address>
										</div>
										<p className="text-ink-2">
											Im Falle eines Absturzes werden folgende anonymisierte
											Daten an Firebase übermittelt:
										</p>
										<ul className="list-disc list-inside space-y-2 ml-4 text-ink-2">
											<li>Zeitpunkt des Absturzes</li>
											<li>App-Status</li>
											<li>Stacktraces (Fehlerberichte)</li>
											<li>Betriebssystem-Version und Gerätehersteller</li>
											<li>Letzte Logmeldungen vor dem Absturz</li>
										</ul>
										<p className="text-ink-2">
											Es werden <strong>keine personenbezogenen Daten</strong>{" "}
											an Google übermittelt. Weitere Informationen zur
											Datenverarbeitung durch Google finden Sie unter:
											<a
												className="ml-1 font-medium text-brand-ink underline underline-offset-2"
												href="https://firebase.google.com/support/privacy"
												rel="noopener noreferrer"
												target="_blank"
											>
												https://firebase.google.com/support/privacy
											</a>
										</p>
										<p className="text-ink-2">
											Rechtsgrundlage der Datenverarbeitung ist Art. 6 Abs. 1
											lit. f DSGVO (berechtigtes Interesse an der Fehleranalyse
											und App-Verbesserung).
										</p>
									</div>
								</article>
							</div>
						</section>

						{/* Personenbezogene Daten Section */}
						<section
							className="scroll-mt-20"
							id="personenbezogene-daten"
						>
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Verarbeitung personenbezogener Daten (TUMonline-Login)
							</h2>
							<div className="space-y-4">
								<p className="text-ink-2">
									Bei Login über TUMonline mittels eines autorisierten Tokens
									erheben und verarbeiten wir die folgenden personenbezogenen
									Informationen, die mit Ihrem Gerät verknüpft werden:
								</p>
								<ul className="list-disc list-inside space-y-2 ml-4 text-ink-2">
									<li>Ihr vollständiger Name</li>
									<li>Ihre TUM-Kennung (z. B. „go42tum")</li>
								</ul>
								<div className="border-l-2 border-line pl-4">
									<p className="text-ink-2">
										Es werden{" "}
										<strong>keine weiteren personenbezogenen Daten</strong> (z.
										B. Vorlesungen, Noten, Studienbeitragsstatus) auf unseren
										Servern gespeichert. Alle studienbezogenen Informationen
										werden <strong>ausschließlich direkt von TUMonline</strong>{" "}
										abgerufen und verbleiben auf dem Gerät. Der Zugriff erfolgt
										nur, wenn Sie vorher die entsprechende Berechtigung erteilt
										haben.
									</p>
								</div>
							</div>
						</section>

						{/* Rechte Section */}
						<section className="scroll-mt-20" id="rechte">
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Ihre Rechte
							</h2>
							<div className="space-y-4">
								<p className="text-ink-2">
									Als betroffene Person haben Sie folgende Rechte gemäß Art. 15
									ff. DSGVO:
								</p>
								<ul className="list-disc list-inside space-y-2 ml-4 text-ink-2">
									<li>Auskunft über die zu Ihrer Person gespeicherten Daten</li>
									<li>Berichtigung unrichtiger Daten</li>
									<li>
										Löschung Ihrer Daten (sofern keine gesetzliche
										Aufbewahrungspflicht besteht)
									</li>
									<li>Einschränkung der Verarbeitung</li>
									<li>Widerspruch gegen die Verarbeitung</li>
									<li>Datenübertragbarkeit</li>
								</ul>
								<div className="border-l-2 border-line pl-4">
									<p className="text-ink-2">
										Zur Ausübung dieser Rechte wenden Sie sich bitte an uns über
										die oben angegebene Kontaktadresse.
									</p>
								</div>
							</div>
						</section>

						{/* Änderungen Section */}
						<section className="scroll-mt-20" id="aenderungen">
							<h2 className="mb-3 border-b-[1.5px] border-rule pb-2 text-[22px] font-bold">
								Änderungen der Datenschutzerklärung
							</h2>
							<div className="space-y-4">
								<p className="text-ink-2">
									Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf zu
									aktualisieren.
								</p>
							</div>
						</section>
					</div>
				</div>
			</div>
		</>
	);
}
