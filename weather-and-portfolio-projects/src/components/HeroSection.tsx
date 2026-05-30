import { FadeInDiv, FadeInP, Magnet, ContactButton } from "./ui";

export default function HeroSection() {
  return (
    <section
      className="relative flex h-screen w-full flex-col"
      style={{ overflowX: "clip" }}
    >
      {/* Navbar */}
      <FadeInDiv
        delay={0}
        y={-20}
        className="flex w-full items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
      >
        <nav className="flex w-full items-center justify-between gap-6">
          {["About", "Price", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
            >
              {item}
            </a>
          ))}
        </nav>
      </FadeInDiv>

      {/* Hero Heading */}
      <div className="relative z-20 w-full overflow-hidden">
        <FadeInDiv delay={0.15} y={40}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5"
          >
            Hi, i&apos;m NADIR
          </h1>
        </FadeInDiv>
      </div>

      {/* Hero Portrait (centered) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="pointer-events-auto absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
          <FadeInDiv delay={0.6} y={30}>
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <img
                src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
                alt="Jack portrait"
                draggable={false}
                className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] h-auto select-none pointer-events-none"
              />
            </Magnet>
          </FadeInDiv>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex items-end justify-between pb-7 sm:pb-8 md:pb-10 px-6 md:px-10">
        <FadeInP
          delay={0.35}
          y={20}
          className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
          style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
        >
          a 3d creator driven by crafting striking and unforgettable projects
        </FadeInP>

        <FadeInDiv delay={0.5} y={20}>
          <ContactButton />
        </FadeInDiv>
      </div>
    </section>
  );
}
