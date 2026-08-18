import { motion } from "framer-motion";

import { styles } from "../styles";
import { industries } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const IndustryCard = ({ index, name, icon: Icon }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.1, 0.5)}
    className='flex items-center gap-3 bg-tertiary border border-white/5 rounded-xl px-6 py-4'
  >
    <Icon className='w-5 h-5 text-accent shrink-0' />
    <span className='text-white-100 text-[15px] font-medium'>{name}</span>
  </motion.div>
);

const Industries = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Where we've worked</p>
        <h2 className={styles.sectionHeadText}>Industries.</h2>
      </motion.div>

      <div className='mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4'>
        {industries.map((industry, index) => (
          <IndustryCard key={industry.id} index={index} {...industry} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Industries, "industries");
