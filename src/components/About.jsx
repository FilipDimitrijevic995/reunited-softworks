import { motion } from "framer-motion";

import { styles } from "../styles";
import { brand } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Who we are</p>
        <h2 className={styles.sectionHeadText}>About {brand.shortName}.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-white text-[19px] font-medium max-w-3xl leading-[32px]'
      >
        {brand.description}
      </motion.p>

      <p className='mt-6 text-accent font-heading font-semibold text-[20px] max-w-3xl'>
        {brand.tagline}
      </p>

      {brand.story.map((paragraph, index) => (
        <motion.p
          key={`about-story-${index}`}
          variants={fadeIn("", "", 0.2 + index * 0.15, 1)}
          className='mt-6 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          {paragraph}
        </motion.p>
      ))}
    </>
  );
};

export default SectionWrapper(About, "about");
