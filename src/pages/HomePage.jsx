import { useRef } from "react";
import { motion } from "motion/react";
import AnimatedClock from "../components/clock/AnimatedClock";
import ScreenNav from "../components/layout/ScreenNav";
import Toolbar from "../components/layout/Toolbar";
import HoverCard from "../components/ui/HoverCard";

const features = [
  {
    title: "Smart alarms",
    text: "Set labels, repeat days, snooze, and sound — just like a native alarm app.",
  },
  {
    title: "Polished interactions",
    text: "Cards lift on hover with spring physics powered by Motion.",
  },
];

function HomePage({ activeAlarmCount, clockTime, dateLabel }) {
  const scrollRef = useRef(null);

  return (
    <section className="wrap screen-clock">
      <ScreenNav title="Clock" />

      <div className="page scroll-page" ref={scrollRef}>
        <AnimatedClock
          dateLabel={dateLabel}
          scrollRef={scrollRef}
          time={clockTime}
        />

        <motion.div
          className="below-fold"
          initial={{ opacity: 0, y: 32 }}
          viewport={{ amount: 0.15, root: scrollRef }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="section-label">About</p>
          {features.map((item, index) => (
            <HoverCard className="info-card" key={item.title}>
              <p className="card-index">0{index + 1}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </HoverCard>
          ))}

          <HoverCard className="info-card cta-card">
            <h3>Ready to set an alarm?</h3>
            <p>Tap Alarm below or use Set Alarm from the list screen.</p>
            <a className="pill-button" href="#/set">
              Set Alarm
            </a>
          </HoverCard>
        </motion.div>
      </div>

      <Toolbar
        links={[
          { href: "#/", label: "Clock", active: true },
          { href: "#/alarms", label: "Alarm", badge: activeAlarmCount },
        ]}
      />
    </section>
  );
}

export default HomePage;
