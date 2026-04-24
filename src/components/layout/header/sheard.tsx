import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ElementType } from "react";

export type LinkItemType = {
	label: string;
	href: string;
	icon: LucideIcon | ElementType;
	description?: string;
};

export function LinkItem({
	label,
	description,
	icon: Icon,
	className,
	href,
	...props
}: React.ComponentProps<"a"> & LinkItemType) {
	const t = useTranslations();
	return (
		<Link
			className={cn("flex gap-x-2 rounded-md p-2 hover:bg-accent", className)}
			href={href}
			{...props}
		>
			<div className="flex aspect-square size-12 items-center justify-center rounded-md border bg-card text-sm shadow-sm">
				<Icon className="size-5 text-foreground" />
			</div>
			<div className="flex flex-col items-start justify-center">
				<span className="font-medium">{t(label)}</span>
				{description && (
					<span className="line-clamp-2 text-muted-foreground text-xs">
						{t(description)}
					</span>
				)}
			</div>
		</Link>
	);
}
