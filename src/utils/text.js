export const getCaseStudyTitle = (industry) => {
  const parts = industry.split(" / ");
  return parts.length > 1 ? parts.slice(1).join(" / ") : industry;
};
