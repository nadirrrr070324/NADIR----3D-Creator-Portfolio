import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
  type ElementType,
  type ComponentProps,
} from "react";

/* =========================================================
   ContactButton
========================================================= */
export function ContactButton({ label = "Contact Me" }: { label?: string }) {
  return (
    <button
      className="relative inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest text-xs sm:text-sm md:text-base px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-95"
      style={{
        background:
          "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
        boxShadow:
          "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
        outline: "2px solid #ffffff",
        outlineOffset: "-3px",
      }}
    >
      {label}
    </button>
  );
}

/* =========================================================
   LiveProjectButton
========================================================= */
export function LiveProjectButton({
  label = "Live Project",
}: {
  label?: string;
}) {
  return (
    <button
      className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest text-sm sm:text-base px-8 py-3 sm:px-10 sm:py-3.5 cursor-pointer transition-colors duration-200 hover:bg-[#D7E2EA]/10"
    >
      {label}
    </button>
  );
}

/* =========================================================
   FadeIn — dynamic element using motion.create()
========================================================= */
type FadeInOwnProps = {
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

function makeFadeInComponent(Tag: ElementType) {
  const MotionTag = motion.create(Tag);

  const FadeInComponent = React.forwardRef<
    HTMLElement,
    FadeInOwnProps & Omit<ComponentProps<ElementType>, keyof FadeInOwnProps>
  >(
    (
      { delay = 0, duration = 0.7, x = 0, y = 30, children, className, style, ...rest },
      ref,
    ) => {
      return (
        <MotionTag
          ref={ref as any}
          className={className}
          style={style}
          initial={{ opacity: 0, x, y }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, margin: "50px", amount: 0 }}
          transition={{
            delay,
            duration,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          {...rest}
        >
          {children}
        </MotionTag>
      );
    },
  );

  FadeInComponent.displayName = `FadeIn(${
    typeof Tag === "string" ? Tag : "Component"
  })`;
  return FadeInComponent;
}

export const FadeInDiv = makeFadeInComponent("div");
export const FadeInP = makeFadeInComponent("p");
export const FadeInH1 = makeFadeInComponent("h1");
export const FadeInH2 = makeFadeInComponent("h2");
export const FadeInSection = makeFadeInComponent("section");
export const FadeInImg = makeFadeInComponent("img");

/* =========================================================
   Magnet — mouse-following magnetic hover effect
========================================================= */
export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className,
}: {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  const handleMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const mx = e.clientX;
      const my = e.clientY;

      const dx = mx - cx;
      const dy = my - cy;

      // Check if within padding distance of element edge
      const withinX =
        mx >= rect.left - padding && mx <= rect.right + padding;
      const withinY =
        my >= rect.top - padding && my <= rect.bottom + padding;

      if (withinX && withinY) {
        setIsActive(true);
        ref.current.style.transform = `translate3d(${dx / strength}px, ${
          dy / strength
        }px, 0)`;
      } else {
        setIsActive(false);
        ref.current.style.transform = `translate3d(0, 0, 0)`;
      }
    },
    [padding, strength],
  );

  const handleLeave = useCallback(() => {
    setIsActive(false);
    if (ref.current) {
      ref.current.style.transform = `translate3d(0, 0, 0)`;
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, [handleMove, handleLeave]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition: isActive ? activeTransition : inactiveTransition,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   AnimatedText — scroll-driven character reveal
========================================================= */
export function AnimatedText({
  text,
  className,
  scrollOffset,
}: {
  text: string;
  className?: string;
  scrollOffset?: [string, string];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: (scrollOffset ?? ["start 0.8", "end 0.2"]) as any,
  });

  const chars = Array.from(text);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {chars.map((char, i) => (
        <CharReveal
          key={`${char}-${i}`}
          char={char}
          index={i}
          total={chars.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

function CharReveal({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Each character becomes visible as the scroll progress crosses its position
  const start = index / total;
  const end = start + 0.08;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  const displayChar = char === " " ? "\u00A0" : char;

  return (
    <span className="relative inline-block">
      <span style={{ visibility: "hidden" }}>{displayChar}</span>
      <motion.span
        style={{ opacity, position: "absolute", inset: 0 }}
        aria-hidden
      >
        {displayChar}
      </motion.span>
    </span>
  );
}
