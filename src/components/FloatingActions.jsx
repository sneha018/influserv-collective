import { useState, useEffect } from "react";
import { Phone, Mail, ArrowUp } from "lucide-react";

const PHONE = "+919876543210"; // TODO: real number
const EMAIL = "hello@influservcollective.com"; // TODO: real email
const WHATSAPP = "919876543210";
const WHATSAPP_MSG = "Hi Influserv Collective, I'd like to know more.";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
      <path d="M12.012 2c-5.506 0-9.989 4.478-9.989 9.984 0 1.76.459 3.474 1.33 4.982l-1.413 5.161 5.283-1.386a9.948 9.948 0 004.789 1.228h.004c5.505 0 9.988-4.478 9.988-9.984 0-2.668-1.039-5.176-2.927-7.063a9.9 9.9 0 00-7.065-2.922zm5.666 14.195c-.24.674-1.398 1.285-1.936 1.341-.538.057-1.243.255-4.148-.912-3.486-1.401-5.719-4.945-5.892-5.176-.173-.231-1.412-1.88-1.412-3.585 0-1.705.892-2.544 1.21-2.891.317-.347.692-.433.923-.433.231 0 .462.002.663.012.212.01.498-.08.779.593.288.692.98 2.399 1.066 2.572.086.173.144.375.029.606-.115.231-.173.375-.346.577-.173.202-.365.423-.521.568-.173.161-.353.336-.152.682.202.346.897 1.48 1.926 2.397 1.322 1.179 2.438 1.545 2.784 1.718.346.173.548.144.75-.087.202-.231.865-1.01 1.096-1.357.231-.346.462-.288.779-.173.317.115 2.019.952 2.365 1.125.346.173.577.26.663.404.087.144.087.837-.153 1.511z" />
    </svg>
  );
}

export default function FloatingActions({
  phone = PHONE,
  email = EMAIL,
  whatsapp = WHATSAPP,
  message = WHATSAPP_MSG,
}) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const links = [
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      external: true,
      icon: <WhatsAppIcon />,
    },
    {
      key: "phone",
      label: "Call",
      href: `tel:${phone}`,
      icon: <Phone size={17} />,
    },
    {
      key: "mail",
      label: "Email",
      href: `mailto:${email}`,
      icon: <Mail size={17} />,
    },
  ];

  return (
    <aside
      aria-label="Quick actions"
      className="fixed bottom-12 right-0 z-50 flex flex-col items-end gap-2 sm:bottom-16"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {/* Connected Slim Strip: WhatsApp, Call, Email */}
      <div className="flex flex-col overflow-hidden rounded-l-2xl border border-r-0 border-[#EC4899]/40 bg-[#120B1E]/95 shadow-2xl shadow-black/50 backdrop-blur-md">
        {links.map((item, idx) => (
          <a
            key={item.key}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
            className={`group relative flex h-11 w-10 items-center justify-center text-white/85 transition-all duration-200 hover:w-12 hover:bg-[#EC4899] hover:text-white sm:h-12 sm:w-11 ${
              idx !== links.length - 1 ? "border-b border-white/10" : ""
            }`}
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Separate Scroll-Up Tab */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
        className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-l-2xl border border-r-0 border-[#EC4899]/40 bg-[#EC4899] text-white shadow-lg transition-all duration-300 hover:w-12 hover:bg-white hover:text-[#120B1E] sm:h-11 sm:w-11 ${
          showTop
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-full opacity-0"
        }`}
      >
        <ArrowUp size={17} />
      </button>
    </aside>
  );
}