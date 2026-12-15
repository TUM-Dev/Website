import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export const Container = ({
	className,
	...props
}: ComponentProps<"div">) => (
	<div className={cn("mx-auto w-full max-w-[1120px] px-4 sm:px-6", className)} {...props} />
);

/** The top of every page: title, one paragraph, optional actions and picture. */
export const PageHeader = ({
	title,
	lead,
	actions,
	aside,
	children,
}: {
	title: ReactNode;
	lead?: ReactNode;
	actions?: ReactNode;
	aside?: ReactNode;
	children?: ReactNode;
}) => (
	<section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
		<Container>
			<div
				className={cn(
					"grid gap-8",
					aside && "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14",
				)}
			>
				<div>
					<h1 className="max-w-3xl text-[30px] leading-[1.15] font-extrabold sm:text-[40px]">
						{title}
					</h1>
					{lead && (
						<p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-pretty text-ink-2">
							{lead}
						</p>
					)}
					{actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}
				</div>
				{aside}
			</div>
			{children}
		</Container>
	</section>
);

/** Plain figures under a heading rule; no tiles, no accent colour. */
export const Facts = ({ items }: { items: { value: ReactNode; label: string }[] }) => (
	<dl className="mt-10 grid grid-cols-2 border-t border-line sm:grid-cols-4">
		{items.map((f) => (
			<div className="border-b border-line py-3 pr-4 sm:border-b-0" key={f.label}>
				<dd className="num font-display text-[28px] font-extrabold text-brand-ink">{f.value}</dd>
				<dt className="text-sm text-ink-3">{f.label}</dt>
			</div>
		))}
	</dl>
);

/** A heading with a rule under it, as in a printed document. */
export const SectionHead = ({
	title,
	caption,
	action,
	as: H = "h2",
	className,
}: {
	title: ReactNode;
	caption?: ReactNode;
	action?: ReactNode;
	as?: "h2" | "h3";
	className?: string;
}) => (
	<div className={cn("mb-6", className)}>
		<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-[1.5px] border-rule pb-2">
			<H className={H === "h2" ? "text-[22px] font-bold sm:text-2xl" : "text-[17px] font-bold"}>
				{title}
			</H>
			{action}
		</div>
		{caption && <p className="mt-3 max-w-2xl text-ink-2">{caption}</p>}
	</div>
);

export const Section = ({
	id,
	title,
	caption,
	action,
	children,
	className,
}: {
	id?: string;
	title?: ReactNode;
	caption?: ReactNode;
	action?: ReactNode;
	children: ReactNode;
	className?: string;
}) => (
	<section className={cn("scroll-mt-20 pb-14 sm:pb-16", className)} id={id}>
		<Container>
			{title && <SectionHead action={action} caption={caption} title={title} />}
			{children}
		</Container>
	</section>
);

/** Small text link with an arrow, used as a section action. */
export const TextLink = ({
	to,
	href,
	children,
	className,
}: {
	to?: string;
	href?: string;
	children: ReactNode;
	className?: string;
}) => {
	const cls = cn("text-[14.5px] text-brand-ink hover:underline", className);
	if (to) {
		return (
			<Link className={cls} to={to}>
				{children}
			</Link>
		);
	}
	const external = href?.startsWith("http");
	return (
		<a
			className={cls}
			href={href}
			{...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
		>
			{children}
		</a>
	);
};

type BtnVariant = "primary" | "secondary";
const btnVariants: Record<BtnVariant, string> = {
	primary: "bg-brand text-white hover:bg-brand-hover",
	secondary: "border border-line-strong text-ink hover:bg-surface",
};
const btnBase =
	"inline-flex h-10 items-center justify-center gap-2 rounded-ui px-4 text-[14.5px] font-semibold whitespace-nowrap no-underline [&_svg]:size-4 [&_svg]:shrink-0";

export const Btn = ({
	to,
	href,
	variant = "primary",
	className,
	children,
}: {
	to?: string;
	href?: string;
	variant?: BtnVariant;
	className?: string;
	children: ReactNode;
}) => {
	const cls = cn(btnBase, btnVariants[variant], className);
	if (to) {
		return (
			<Link className={cls} to={to}>
				{children}
			</Link>
		);
	}
	const external = href?.startsWith("http");
	return (
		<a
			className={cls}
			href={href}
			{...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
		>
			{children}
		</a>
	);
};

/** Shared links so every CTA says the same thing and goes to the same place. */
export const LINKS = {
	github: "https://github.com/TUM-Dev",
	mail: "mailto:app@tum.de",
	newsletter: "https://groups.google.com/u/0/a/tum.dev/g/announce/about",
};

/** Closing paragraph with the next step; a section like any other. */
export const Closing = ({
	title,
	body,
	actions,
}: {
	title: ReactNode;
	body: ReactNode;
	actions: ReactNode;
}) => (
	<Section title={title}>
		<p className="max-w-2xl text-ink-2">{body}</p>
		<div className="mt-5 flex flex-wrap gap-2">{actions}</div>
	</Section>
);
