import { AnimatedText, ContactButton, FadeInH2, FadeInImg } from "./ui";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Decorative 3D images in corners */}
      {/* Top-left: Moon */}
      <FadeInImg
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
        alt=""
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] h-auto pointer-events-none select-none"
      />

      {/* Top-right: Lego */}
      <FadeInImg
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
        alt=""
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] h-auto pointer-events-none select-none"
      />

      {/* Bottom-left: 3D object */}
      <FadeInImg
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
        alt=""
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] h-auto pointer-events-none select-none"
      />

      {/* Bottom-right: 3D group */}
      <FadeInImg
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
        alt=""
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] h-auto pointer-events-none select-none"
      />

      <div className="relative z-10 flex flex-col items-center justify-center gap-10 sm:gap-14 md:gap-16 w-full">
        <FadeInH2
          delay={0}
          y={40}
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          About me
        </FadeInH2>

        <div className="flex flex-col items-center justify-center gap-16 sm:gap-20 md:gap-24 w-full">
          <AnimatedText
            text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            scrollOffset={["start 0.8", "end 0.2"]}
          />
          <ContactButton />
        </div>
      </div>
    </section>
  );
}
