import { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { styles } from "../styles";
import { caseStudies } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { getCaseStudyTitle } from "../utils/text";
import CaseStudyModal from "./CaseStudyModal";

const MAX_VISIBLE_TAGS = 4;

const CaseStudyCard = ({ index, project, onSelect }) => {
  const Icon = project.icon;
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  const hiddenTagCount = project.tags.length - visibleTags.length;

  return (
    <motion.div
      initial='hidden'
      animate='show'
      variants={fadeIn("up", "spring", (index % 4) * 0.15, 0.75)}
      className='h-full'
    >
      <Tilt
        tiltMaxAngleX={6}
        tiltMaxAngleY={6}
        scale={1.02}
        className='bg-tertiary p-6 rounded-2xl w-full h-full'
      >
        <button
          type='button'
          onClick={() => onSelect(project)}
          className='w-full h-full text-left cursor-pointer flex flex-col'
        >
          <div className='relative w-full h-[140px] shrink-0 rounded-xl overflow-hidden bg-black-200 flex flex-col items-center justify-center gap-2'>
            {project.image ? (
              <>
                <img
                  src={project.image}
                  alt={project.industry}
                  className='absolute inset-0 w-full h-full object-cover object-top'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black-200 via-black-200/40 to-black-200/10' />
                <span className='relative text-white font-heading font-bold text-[20px] text-center px-4'>
                  {getCaseStudyTitle(project.industry)}
                </span>
              </>
            ) : (
              <div className='absolute inset-0 accent-gradient flex flex-col items-center justify-center gap-2'>
                {Icon && <Icon className='w-8 h-8 text-white/90' />}
                <span className='text-white font-heading font-bold text-[20px] text-center px-4'>
                  {getCaseStudyTitle(project.industry)}
                </span>
              </div>
            )}
          </div>

          <div className='mt-5 flex-1'>
            <p className='text-secondary text-[14px] leading-relaxed line-clamp-4'>
              {project.summary}
            </p>
          </div>

          <div className='mt-4 flex flex-wrap gap-2'>
            {visibleTags.map((tag) => (
              <span
                key={`${project.industry}-${tag.name}`}
                className='text-[12px] px-3 py-1 rounded-full bg-black-200 text-accent font-medium'
              >
                {tag.name}
              </span>
            ))}
            {hiddenTagCount > 0 && (
              <span className='text-[12px] px-3 py-1 rounded-full bg-black-200 text-secondary font-medium'>
                +{hiddenTagCount}
              </span>
            )}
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

const CARDS_PER_PAGE = 6;

const Works = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProjects =
    activeCategory === "All"
      ? caseStudies
      : caseStudies.filter((project) => project.category === activeCategory);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredProjects.length / CARDS_PER_PAGE)
  );
  const pagedProjects = filteredProjects.slice(
    (currentPage - 1) * CARDS_PER_PAGE,
    currentPage * CARDS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const goToPage = (page) => {
    setCurrentPage(page);
    document
      .getElementById("work")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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

      <div className='mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch'>
        {pagedProjects.map((project, index) => (
          <CaseStudyCard
            key={project.id}
            index={index}
            project={project}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {pageCount > 1 && (
        <div className='mt-10 flex items-center justify-center gap-4'>
          <button
            type='button'
            onClick={() => goToPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            aria-label='Previous page'
            className='w-9 h-9 rounded-full bg-black-200 text-secondary flex items-center justify-center transition-colors hover:text-white disabled:opacity-30 disabled:hover:text-secondary disabled:cursor-not-allowed'
          >
            <ChevronLeft className='w-4 h-4' />
          </button>

          <div className='flex items-center gap-2'>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  type='button'
                  onClick={() => goToPage(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page}
                  className={`w-9 h-9 rounded-full text-[14px] font-medium transition-colors ${
                    currentPage === page
                      ? "bg-accent text-primary"
                      : "bg-black-200 text-secondary hover:text-white"
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>

          <button
            type='button'
            onClick={() => goToPage(Math.min(pageCount, currentPage + 1))}
            disabled={currentPage === pageCount}
            aria-label='Next page'
            className='w-9 h-9 rounded-full bg-black-200 text-secondary flex items-center justify-center transition-colors hover:text-white disabled:opacity-30 disabled:hover:text-secondary disabled:cursor-not-allowed'
          >
            <ChevronRight className='w-4 h-4' />
          </button>
        </div>
      )}

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default SectionWrapper(Works, "work");
