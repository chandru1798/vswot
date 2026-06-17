import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import Link from "next/link";

export function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-ink-100 bg-paper/95 backdrop-blur dark:border-ink-700 dark:bg-ink-950/95 sm:hidden">
      <a
        href={`tel:${siteConfig.nap.phone}`}
        className="flex flex-1 items-center justify-center gap-2 border-r border-ink-100 dark:border-ink-700 py-3.5 text-sm font-semibold text-ink-900 dark:text-paper"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Now
      </a>
      <Link
        href="/contact"
        className="flex flex-[1.4] items-center justify-center gap-2 bg-signal-500 py-3.5 text-sm font-semibold text-ink-950"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Get Free Audit
      </Link>
    </div>
  );
}
