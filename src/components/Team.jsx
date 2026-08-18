import { motion } from "framer-motion";
import { Linkedin, Users } from "lucide-react";

import { styles } from "../styles";
import { team } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const PMCard = ({ index, name, role, bio, photo, linkedinUrl }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.2, 0.75)}
    className='bg-tertiary rounded-2xl p-8 flex flex-col items-center text-center gap-4 w-full sm:w-[280px]'
  >
    <div className='w-24 h-24 rounded-full bg-black-200 flex items-center justify-center overflow-hidden'>
      {photo ? (
        <img src={photo} alt={name} className='w-full h-full object-cover' />
      ) : (
        <Users className='w-10 h-10 text-secondary' />
      )}
    </div>
    <div>
      <h3 className='text-white font-heading font-bold text-[18px]'>
        {name}
      </h3>
      <p className='text-accent text-[13px] font-semibold uppercase tracking-wide mt-1'>
        {role}
      </p>
    </div>
    <p className='text-secondary text-[14px]'>{bio}</p>
    {linkedinUrl && (
      <a
        href={linkedinUrl}
        target='_blank'
        rel='noopener noreferrer'
        className='mt-1 text-secondary hover:text-accent transition-colors'
        aria-label={`${name} on LinkedIn`}
      >
        <Linkedin className='w-5 h-5' />
      </a>
    )}
  </motion.div>
);

const Team = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Who you'll work with</p>
        <h2 className={styles.sectionHeadText}>Our Team.</h2>
      </motion.div>

      <div className='mt-16 flex flex-wrap gap-8 justify-center'>
        {team.pms.map((pm, index) => (
          <PMCard key={pm.id} index={index} {...pm} />
        ))}
      </div>

      <motion.div
        variants={fadeIn("up", "spring", 0.3, 0.75)}
        className='mt-12 bg-black-100 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row gap-8 items-start sm:items-center'
      >
        <div className='shrink-0 w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center'>
          <Users className='w-8 h-8 text-accent' />
        </div>
        <div>
          <h3 className='text-white font-heading font-bold text-[20px]'>
            {team.engineering.headcount} Senior Engineers
          </h3>
          <p className='text-secondary text-[14px] mt-2 leading-relaxed'>
            {team.engineering.blurb}
          </p>
          <div className='mt-4 flex flex-wrap gap-2'>
            {team.engineering.competencies.map((c) => (
              <span
                key={c}
                className='text-[12px] px-3 py-1 rounded-full bg-tertiary text-accent font-medium'
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Team, "team");
