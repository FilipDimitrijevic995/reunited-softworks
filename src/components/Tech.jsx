import { motion } from "framer-motion";

import { styles } from "../styles";
import { techStack } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What we work with</p>
        <h2 className={styles.sectionHeadText}>Tech Stack.</h2>
      </motion.div>

      <div className='mt-12 flex flex-row flex-wrap justify-center gap-6'>
        {techStack.map((tech, index) => (
          <motion.div
            key={tech.name}
            variants={fadeIn("up", "spring", index * 0.05, 0.5)}
            title={tech.name}
            className='w-20 h-20 bg-tertiary rounded-2xl flex items-center justify-center p-3 hover:scale-110 transition-transform'
          >
            {tech.icon ? (
              <img
                src={tech.icon}
                alt={tech.name}
                className='w-full h-full object-contain'
              />
            ) : (
              <span className='text-accent font-heading font-bold text-[13px] text-center leading-tight'>
                {tech.abbr}
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
