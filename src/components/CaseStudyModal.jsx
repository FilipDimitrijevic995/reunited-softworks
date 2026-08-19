import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShieldCheck } from "lucide-react";

import { getCaseStudyTitle } from "../utils/text";

const CaseStudyModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm'
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role='dialog'
            aria-modal='true'
            aria-label={project.industry}
            className='bg-tertiary rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto'
          >
            <div className='relative w-full h-[200px] rounded-t-2xl overflow-hidden bg-black-200 flex items-center justify-center'>
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.industry}
                  className='absolute inset-0 w-full h-full object-cover object-top'
                />
              ) : (
                <div className='absolute inset-0 accent-gradient flex items-center justify-center'>
                  {project.icon && (
                    <project.icon className='w-16 h-16 text-white/90' />
                  )}
                </div>
              )}
              <button
                type='button'
                onClick={onClose}
                aria-label='Close'
                className='absolute top-4 right-4 w-9 h-9 rounded-full bg-black-200/80 flex items-center justify-center text-white hover:bg-black-200 transition-colors'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            <div className='p-8'>
              <h3 className='text-white font-heading font-bold text-[24px]'>
                {getCaseStudyTitle(project.industry)}
              </h3>

              <p className='mt-5 text-secondary text-[13px] uppercase tracking-wide font-semibold'>
                What it was for
              </p>
              <p className='mt-2 text-white text-[15px] leading-relaxed'>
                {project.summary}
              </p>

              <p className='mt-6 text-secondary text-[13px] uppercase tracking-wide font-semibold'>
                Tech stack
              </p>
              <div className='mt-2 flex flex-wrap gap-2'>
                {project.tags.map((tag) => (
                  <span
                    key={tag.name}
                    className='text-[12px] px-3 py-1 rounded-full bg-black-200 text-accent font-medium'
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              <div className='mt-8 flex items-start gap-2 text-secondary text-[12px] leading-relaxed border-t border-white/5 pt-5'>
                <ShieldCheck className='w-4 h-4 text-accent shrink-0 mt-0.5' />
                Client and project names are withheld under NDA — shown here
                are the industry, purpose, and technologies involved.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default CaseStudyModal;
