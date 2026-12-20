import { animate } from "motion/mini";

export function revealSectionIntro(title: Element, description: Element) {
  const mobile = matchMedia("(max-width: 780px)").matches;
  const offsets = mobile ? [12, 10] : [18, 14];
  return [title, description].map((line, index) =>
    animate(line, {
      opacity: [0, 1],
      transform: [`translateY(${offsets[index]}px)`, "translateY(0)"],
    }, {
      duration: index === 0 ? 1.35 : 1.25,
      delay: index * 0.22,
      ease: [0.37, 0, 0.25, 1],
    })
  );
}
