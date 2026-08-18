import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { styles } from "../styles";
import { aiEngineering } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const BenefitCard = ({ index, title, description, icon: Icon }) => (
  <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} className='w-full'>
    <motion.div
      variants={fadeIn("up", "spring", index * 0.15, 0.75)}
      className='w-full h-full'
    >
      <div className='bg-tertiary border border-white/5 rounded-[20px] py-8 px-8 min-h-[180px] flex flex-col gap-4 justify-start items-start'>
        <div className='w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center'>
          <Icon className='w-6 h-6 text-accent' />
        </div>
        <h3 className='text-white text-[20px] font-heading font-bold'>
          {title}
        </h3>
        <p className='text-secondary text-[14px] leading-relaxed'>
          {description}
        </p>
      </div>
    </motion.div>
  </Tilt>
);

const AIEngineering = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{aiEngineering.eyebrow}</p>
        <h2 className={styles.sectionHeadText}>{aiEngineering.heading}</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-accent font-heading font-semibold text-[20px] max-w-3xl'
      >
        {aiEngineering.tagline}
      </motion.p>

      <motion.p
        variants={fadeIn("", "", 0.15, 1)}
        className='mt-6 text-white text-[17px] max-w-3xl leading-[30px]'
      >
        {aiEngineering.intro}
      </motion.p>

      <motion.p
        variants={fadeIn("", "", 0.2, 1)}
        className='mt-4 text-secondary text-[15px] max-w-3xl leading-[28px]'
      >
        {aiEngineering.description}
      </motion.p>

      <div className='mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8'>
        {aiEngineering.benefits.map((benefit, index) => (
          <BenefitCard key={benefit.title} index={index} {...benefit} />
        ))}
      </div>

      <motion.div
        variants={fadeIn("up", "spring", 0.3, 0.75)}
        className='mt-20'
      >
        <p className={`${styles.sectionSubText} text-center`}>
          Our approach
        </p>

        <div className='mt-6 flex flex-wrap items-center justify-center gap-3'>
          {aiEngineering.pipeline.map((stage, index) => (
            <div key={stage} className='flex items-center gap-3'>
              <span className='rounded-full border border-accent/30 bg-tertiary px-5 py-2 text-white text-[14px] font-medium'>
                {stage}
              </span>
              {index < aiEngineering.pipeline.length - 1 && (
                <ArrowRight className='w-4 h-4 text-accent/50' />
              )}
            </div>
          ))}
        </div>

        <p className='mt-6 text-secondary text-[14px] max-w-2xl mx-auto text-center leading-relaxed'>
          {aiEngineering.pipelineNote}
        </p>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.2, 1)}
        className='mt-16 text-center text-white text-[22px] font-heading font-semibold'
      >
        {aiEngineering.closing}
      </motion.p>
    </>
  );
};

export default SectionWrapper(AIEngineering, "ai-engineering");
