import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { process as processSteps } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ProcessCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <VerticalTimelineElement
      contentStyle={{ background: "#131826", color: "#fff" }}
      contentArrowStyle={{ borderRight: "7px solid #131826" }}
      date={`Step ${item.step}`}
      iconStyle={{ background: item.iconBg }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          <Icon className='w-6 h-6 text-accent' />
        </div>
      }
    >
      <div>
        <h3 className='text-white text-[22px] font-heading font-bold'>
          {item.title}
        </h3>
      </div>

      <ul className='mt-5 list-disc ml-5 space-y-2'>
        {item.points.map((point, index) => (
          <li
            key={`process-point-${index}`}
            className='text-white-100 text-[14px] pl-1 tracking-wide'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Process = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>How we work</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Our Process.
        </h2>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline>
          {processSteps.map((item) => (
            <ProcessCard key={item.step} item={item} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Process, "process");
