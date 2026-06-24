import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

function AnimatedClock({ time, dateLabel, scrollRef }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.55], [1, 0.78]);
  const y = useTransform(scrollYProgress, [0, 0.55], [0, -100]);
  // const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], [0, 10, 0]);
  // const skewY = useTransform(
  //   scrollYProgress,
  //   [0, 0.45, 0.75, 1],
  //   [0, -4, 2, 0],
  // );

  return (
    <section className="clock-stage" ref={heroRef}>
      <div className="clock-pin">
        <div className="extra-box" />
        <motion.div className="clock-display" style={{ scale, y }}>
          <span className="clock-time">{time}</span>
          <small>{dateLabel}</small>
        </motion.div>
      </div>
    </section>
  );
}

export default AnimatedClock;
