import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
	const { resolvedTheme, setTheme } = useTheme();
	const dark = resolvedTheme === "dark";
	return (
		<button
			aria-label={dark ? "Helles Design aktivieren" : "Dunkles Design aktivieren"}
			className="inline-flex size-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-tile hover:text-ink"
			onClick={() => setTheme(dark ? "light" : "dark")}
			suppressHydrationWarning
			title={dark ? "Hell" : "Dunkel"}
			type="button"
		>
			{dark ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
		</button>
	);
}
