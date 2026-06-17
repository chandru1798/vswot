import { siteConfig } from "@/data/siteConfig";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi VSWOT, I'd like to get a free digital marketing consultation."
  );

  return (
    <a
      href={`https://wa.me/${siteConfig.nap.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VSWOT on WhatsApp"
      className="group fixed bottom-24 right-4 sm:bottom-6 sm:right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105 focus-visible:scale-105"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.43 1.26 4.87L2 22l5.27-1.27A9.95 9.95 0 0 0 12.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm0 18.18c-1.6 0-3.13-.43-4.46-1.24l-.32-.19-3.13.76.79-3.05-.21-.32A8.17 8.17 0 0 1 3.82 12c0-4.54 3.7-8.18 8.22-8.18 4.52 0 8.18 3.64 8.18 8.18 0 4.52-3.66 8.18-8.18 8.18Zm4.49-6.13c-.25-.12-1.45-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.25-.63.79-.78.95-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.52.12.16 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.45-.59 1.65-1.16.21-.57.21-1.06.14-1.16-.06-.1-.22-.16-.47-.28Z" />
      </svg>
      <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-ink-900 px-3 py-1.5 text-sm font-medium text-paper opacity-0 transition-opacity group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
