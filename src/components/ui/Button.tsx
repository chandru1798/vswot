import Link from "next/link";
import { type ReactNode, type ButtonHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 rounded-full whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-signal-500 text-ink-950 hover:bg-signal-400 shadow-soft hover:shadow-lift hover:-translate-y-0.5",
  secondary:
    "bg-ink-900 text-paper hover:bg-ink-800 dark:bg-paper dark:text-ink-900 dark:hover:bg-paper/90 hover:-translate-y-0.5",
  outline:
    "border border-ink-200 dark:border-ink-600 text-ink-900 dark:text-paper hover:border-signal-500 hover:text-signal-600 dark:hover:text-signal-400",
  ghost: "text-ink-900 dark:text-paper hover:text-signal-600 dark:hover:text-signal-400",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-sm sm:text-base px-5 py-2.5 sm:px-6 sm:py-3",
  lg: "text-base sm:text-lg px-7 py-3.5 sm:px-8 sm:py-4",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
}

interface LinkButtonProps extends CommonProps {
  href: string;
  external?: boolean;
}

interface NativeButtonProps
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const {
    variant = "primary",
    size = "md",
    children,
    className = "",
    showArrow = false,
  } = props;

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, external } = props;
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
          {showArrow && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {showArrow && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
      </Link>
    );
  }

  const { type = "button", ...rest } = props as NativeButtonProps;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
      {showArrow && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
