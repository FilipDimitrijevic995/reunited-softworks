import { useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { caseStudies } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import CaseStudyModal from "./CaseStudyModal";

const CaseStudyCard = ({ index, project, onSelect }) => {
  const Icon = project.icon;

  return (
    <motion.div
      initial='hidden'
      animate='show'
      variants={fadeIn("up", "spring", (index % 4) * 0.15, 0.75)}
    >
      <Tilt
        tiltMaxAngleX={6}
        tiltMaxAngleY={6}
        scale={1.02}
        className='bg-tertiary p-6 rounded-2xl sm:w-[360px] w-full h-full'
      >
        <button
          type='button'
          onClick={() => onSelect(project)}
          className='w-full h-full text-left cursor-pointer'
        >
          <div className='w-full h-[140px] rounded-xl accent-gradient bg-black-200 flex flex-col items-center justify-center gap-2'>
            {Icon && <Icon className='w-8 h-8 text-white/90' />}
            <span className='text-white font-heading font-bold text-[20px] text-center px-4'>
              {project.industry}
            </span>
          </div>

          <div className='mt-5'>
            <p className='text-secondary text-[14px] leading-relaxed'>
              {project.summary}
            </p>
          </div>

          <div className='mt-4 flex flex-wrap gap-2'>
            {project.tags.map((tag) => (
              <span
                key={`${project.industry}-${tag.name}`}
                className='text-[12px] px-3 py-1 rounded-full bg-black-200 text-accent font-medium'
              >
                {tag.name}
              </span>
            ))}
          </div>

          <p className='mt-4 text-accent text-[13px] font-semibold'>
            View details →
          </p>
        </button>
      </Tilt>
    </motion.div>
  );
};

const categories = [
  "All",
  ...new Set(caseStudies.map((project) => project.category)),
];

const Works = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((project) => project.category === activeCategory);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Our work</p>
        <h2 className={styles.sectionHeadText}>Track Record.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          A sample of the industries and technologies we've worked across.
          Specific engagements are kept confidential under client NDAs.
        </motion.p>
      </div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-10 flex flex-wrap gap-3'
      >
        {categories.map((category) => (
          <button
            key={category}
            type='button'
            onClick={() => setActiveCategory(category)}
            className={`text-[14px] px-4 py-2 rounded-full font-medium transition-colors ${
              activeCategory === category
                ? "bg-accent text-primary"
                : "bg-black-200 text-secondary hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {filteredProjects.map((project, index) => (
          <CaseStudyCard
            key={project.id}
            index={index}
            project={project}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default SectionWrapper(Works, "work");
