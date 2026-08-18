import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, description, icon: Icon }) => (
  <Tilt
    tiltMaxAngleX={8}
    tiltMaxAngleY={8}
    scale={1.02}
    className='xs:w-[250px] w-full'
  >
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full h-full'
    >
      <div className='bg-tertiary border border-white/5 rounded-[20px] py-8 px-8 min-h-[240px] flex flex-col gap-4 justify-start items-start'>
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

const Services = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What we do</p>
        <h2 className={styles.sectionHeadText}>Services.</h2>
      </motion.div>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Services, "services");
