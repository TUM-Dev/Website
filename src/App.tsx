import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import AboutPage from "@/pages/AboutPage";
import AppsPage from "@/pages/AppsPage";
import ContactPage from "@/pages/ContactPage";
import DataProtectionPage from "@/pages/DataProtectionPage";
import HelpNeededPage from "@/pages/HelpNeededPage";
import HomePage from "@/pages/HomePage";
import ImprintPage from "@/pages/ImprintPage";
import MembershipPage from "@/pages/MembershipPage";
import NotFoundPage from "@/pages/NotFoundPage";

/** Scroll to the hash target (e.g. /#einstieg) or to the top on navigation. */
function ScrollManager() {
	const { pathname, hash } = useLocation();
	useEffect(() => {
		if (hash) {
			const el = document.getElementById(hash.slice(1));
			if (el) {
				el.scrollIntoView({ behavior: "smooth" });
				return;
			}
		}
		window.scrollTo(0, 0);
	}, [pathname, hash]);
	return null;
}

function App() {
	return (
		<div className="flex min-h-screen flex-col bg-page">
			<ScrollManager />
			<Header />
			<main className="flex-1">
				<Routes>
					<Route element={<HomePage />} path="/" />
					<Route element={<AboutPage />} path="/about" />
					<Route element={<ContactPage />} path="/contact" />
					<Route element={<DataProtectionPage />} path="/privacy" />
					<Route element={<ImprintPage />} path="/imprint" />
					<Route element={<HelpNeededPage />} path="/mitmachen" />
					<Route element={<AppsPage />} path="/apps" />
					<Route element={<MembershipPage />} path="/verein-beitreten" />
					<Route element={<NotFoundPage />} path="*" />
				</Routes>
			</main>
			<Footer />
		</div>
	);
}

export default App;
