import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export const Container = ({
	className,
	...props
}: ComponentProps<"div">) => (
	<div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />
);

/** Small mono label above titles, styled like a code comment. */
export const Eyebrow = ({
	children,
	className,
	onDark,
}: {
	children: ReactNode;
	className?: string;
	onDark?: boolean;
}) => (
	<p
		className={cn(
			"font-mono text-[13px] font-medium lowercase",
			onDark ? "text-band-ink" : "text-ink-3",
			className,
		)}
	>
		<span aria-hidden className="text-accent-hi">
			{"// "}
		</span>
		{children}
	</p>
);

export interface Figure {
	value: ReactNode;
	label: string;
}

/** The dark band every page opens with: label, title, takeaway, figures. */
export const Hero = ({
	label,
	title,
	lead,
	figures,
	actions,
	aside,
	compact,
}: {
	label: string;
	title: ReactNode;
	lead: ReactNode;
	figures?: Figure[];
	actions?: ReactNode;
	aside?: ReactNode;
	compact?: boolean;
}) => (
	<section className="bg-band text-band-ink">
		<Container className={compact ? "pt-12 pb-10 sm:pt-14 sm:pb-12" : "pt-14 pb-12 sm:pt-20 sm:pb-16"}>
			<div
				className={cn(
					"grid items-center gap-10",
					aside && "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14",
				)}
			>
				<div>
					<Eyebrow onDark>{label}</Eyebrow>
					<h1
						className={cn(
							"mt-4 font-extrabold text-white",
							compact
								? "text-4xl leading-[1.1] sm:text-5xl"
								: "text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.1rem]",
						)}
					>
						{title}
					</h1>
					<p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-band-ink">
						{lead}
					</p>
					{actions && (
						<div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">{actions}</div>
					)}
				</div>
				{aside}
			</div>
			{figures && figures.length > 0 && (
				<dl className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 md:grid-cols-4">
					{figures.map((f) => (
						<div className="rounded-tile bg-band-2 px-4 py-3 sm:px-5 sm:py-4" key={f.label}>
							<dd className="num text-2xl font-semibold text-band-figure sm:text-4xl">
								{f.value}
							</dd>
							<dt className="mt-1 text-sm text-band-ink">{f.label}</dt>
						</div>
					))}
				</dl>
			)}
		</Container>
	</section>
);

export const Section = ({
	id,
	eyebrow,
	title,
	caption,
	action,
	children,
	className,
}: {
	id?: string;
	eyebrow?: string;
	title?: ReactNode;
	caption?: ReactNode;
	action?: ReactNode;
	children: ReactNode;
	className?: string;
}) => (
	<section className={cn("scroll-mt-24 py-14 sm:py-20", className)} id={id}>
		<Container>
			{(title || eyebrow) && (
				<div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-10">
					<div className="max-w-2xl">
						{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
						{title && (
							<h2 className="mt-3 text-3xl leading-tight font-bold sm:text-[2.5rem]">
								{title}
							</h2>
						)}
						{caption && (
							<p className="mt-3 text-[17px] leading-relaxed text-pretty text-ink-2">
								{caption}
							</p>
						)}
					</div>
					{action}
				</div>
			)}
			{children}
		</Container>
	</section>
);

export const Card = ({ className, ...props }: ComponentProps<"div">) => (
	<div className={cn("rounded-card bg-surface p-6 sm:p-8", className)} {...props} />
);

export const Tile = ({ className, ...props }: ComponentProps<"div">) => (
	<div className={cn("rounded-tile bg-tile p-4", className)} {...props} />
);

type PillTone = "neutral" | "brand" | "band";
const pillTones: Record<PillTone, string> = {
	band: "bg-band-2 text-band-ink",
	brand: "bg-brand-soft text-brand-ink",
	neutral: "bg-tile text-ink-2",
};
export const Pill = ({
	children,
	tone = "neutral",
	className,
}: {
	children: ReactNode;
	tone?: PillTone;
	className?: string;
}) => (
	<span
		className={cn(
			"inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap",
			pillTones[tone],
			className,
		)}
	>
		{children}
	</span>
);

type BtnVariant = "primary" | "secondary" | "white";
const btnVariants: Record<BtnVariant, string> = {
	white: "bg-white text-accent-ink hover:bg-band-ink",
	primary: "bg-accent-hi text-accent-ink hover:brightness-105",
	secondary: "bg-tile text-ink hover:bg-brand-soft",
};
const btnBase =
	"inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold transition-[background-color,filter,color] [&_svg]:size-[18px] [&_svg]:shrink-0";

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

/** Closing call to action, same shape on every page. */
export const CtaBand = ({
	eyebrow,
	title,
	body,
	actions,
	image,
}: {
	eyebrow: string;
	title: ReactNode;
	body: ReactNode;
	actions: ReactNode;
	image?: { src: string; alt: string; position?: string };
}) => (
	<section className="pb-16 sm:pb-24 [.bg-surface+&]:pt-16 sm:[.bg-surface+&]:pt-24">
		<Container>
			<div
				className={cn(
					"grid overflow-hidden rounded-card bg-band text-band-ink",
					image && "lg:grid-cols-[1.25fr_1fr]",
				)}
			>
				<div className="px-6 py-12 sm:px-12 sm:py-16">
					<Eyebrow onDark>{eyebrow}</Eyebrow>
					<h2 className="mt-3 text-4xl leading-tight font-extrabold text-white sm:text-5xl">
						{title}
					</h2>
					<p className="mt-4 max-w-lg text-lg leading-relaxed text-pretty text-band-ink">
						{body}
					</p>
					<div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">{actions}</div>
				</div>
				{image && (
					<div className="relative h-64 lg:h-auto">
						<img
							alt={image.alt}
							className="absolute inset-0 h-full w-full object-cover"
							loading="lazy"
							src={image.src}
							style={{ objectPosition: image.position ?? "center" }}
						/>
					</div>
				)}
			</div>
		</Container>
	</section>
);
