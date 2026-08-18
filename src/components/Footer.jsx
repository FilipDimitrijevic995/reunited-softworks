import { Mail, Linkedin, MapPin } from "lucide-react";

import { navLinks, brand } from "../constants";

const Footer = () => {
  return (
    <footer className='w-full bg-black-200 mt-10'>
      <div className='max-w-7xl mx-auto px-6 sm:px-16 py-10 flex flex-col sm:flex-row justify-between items-center gap-6'>
        <div>
          <p className='text-white font-heading font-bold text-[18px]'>
            {brand.shortName}
          </p>
          <p className='text-secondary text-[13px] mt-1'>{brand.name}</p>
          {brand.location && (
            <p className='flex items-center gap-1.5 text-secondary text-[13px] mt-1'>
              <MapPin className='w-3.5 h-3.5 text-accent' />
              {brand.location} · working across time zones
            </p>
          )}
        </div>

        <ul className='flex flex-wrap gap-6 list-none'>
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                className='text-secondary hover:text-white text-[14px] transition-colors'
              >
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-4'>
          {brand.contactEmail && (
            <a
              href={`mailto:${brand.contactEmail}`}
              className='text-secondary hover:text-accent transition-colors'
              aria-label='Email'
            >
              <Mail className='w-5 h-5' />
            </a>
          )}
          {brand.linkedinUrl && (
            <a
              href={brand.linkedinUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-secondary hover:text-accent transition-colors'
              aria-label='LinkedIn'
            >
              <Linkedin className='w-5 h-5' />
            </a>
          )}
        </div>
      </div>

      <div className='border-t border-white/5 py-5 text-center text-secondary text-[12px]'>
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
