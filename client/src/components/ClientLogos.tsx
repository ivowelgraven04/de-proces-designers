/*
 * ClientLogos – De Proces Designers
 * Infinite horizontal marquee, rechts naar links, rustig tempo (CSS animation)
 */

const clients = [
  { slug: "js-techniek",         name: "JS Techniek",          src: "/client-logos/js-techniek.png" },
  { slug: "martins-daktechniek", name: "Martins Daktechniek",   src: "/client-logos/martins-daktechniek.webp" },
  { slug: "beuker-bouw",         name: "Beuker Bouw",           src: "/client-logos/beuker-bouw.png" },
  { slug: "bouwservice-mako",    name: "Bouwservice Mako",      src: "/client-logos/bouwservice-mako.png" },
  { slug: "dak77",               name: "Dak77",                 src: "/client-logos/dak77.png" },
  { slug: "rechtpunt",           name: "RechtPunt",             src: "/client-logos/rechtpunt.svg" },
  { slug: "fixz24",              name: "Fixz24",                src: "/client-logos/fixz24.png" },
  { slug: "leadhuis",            name: "Leadhuis",              src: "/client-logos/leadhuis.png" },
  { slug: "link2leads",          name: "Link2Leads",            src: "/client-logos/link2leads.svg" },
  { slug: "wonera",              name: "Wonera",                src: "/client-logos/wonera.svg" },
  { slug: "sc-bouw",             name: "S&C Bouw",              src: "/client-logos/sc-bouw.png" },
  { slug: "geckoteq",            name: "GeckoTeq",              src: "/client-logos/geckoteq.png" },
  { slug: "growon",              name: "GrowOn Agency",         src: "/client-logos/growon.png" },
];

export default function ClientLogos() {
  // Triple for seamless loop at any screen width
  const track = [...clients, ...clients, ...clients];
  const itemWidth = 160; // px per slot
  const gap = 48;        // px gap
  const singleSetWidth = clients.length * (itemWidth + gap);

  return (
    <section className="py-16 overflow-hidden" style={{ background: "white" }}>
      {/* Header */}
      <div className="container mb-10 text-center">
        <h2
          className="font-heading mb-2"
          style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 800, color: "#1A2A33" }}
        >
          Deze Bedrijven Gingen Je Voor
        </h2>
        <p className="text-sm" style={{ color: "#718096", fontFamily: "Inter, sans-serif" }}>
          Vertrouwd door ondernemers door heel Nederland
        </p>
      </div>

      {/* Marquee wrapper */}
      <div className="relative">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #fff 0%, transparent 100%)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #fff 0%, transparent 100%)" }}
        />

        {/* Scrolling track */}
        <div
          className="flex items-center"
          style={{
            width: "fit-content",
            gap: `${gap}px`,
            animation: `marquee ${clients.length * 4}s linear infinite`,
          }}
        >
          {track.map((client, i) => (
            <div
              key={i}
              className="shrink-0 flex items-center justify-center"
              style={{ width: `${itemWidth}px`, height: "72px" }}
            >
              <img
                src={client.src}
                alt={client.name}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  opacity: 0.75,
                  transition: "opacity 0.3s",
                  filter: "grayscale(20%)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.opacity = "1";
                  (e.currentTarget as HTMLImageElement).style.filter = "grayscale(0%)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.opacity = "0.75";
                  (e.currentTarget as HTMLImageElement).style.filter = "grayscale(20%)";
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-${singleSetWidth}px); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="animation: marquee"] { animation: none; }
        }
      `}</style>
    </section>
  );
}
