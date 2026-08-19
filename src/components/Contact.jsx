import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Users, MapPin } from "lucide-react";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { brand, team, contactGuarantees } from "../constants";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className='xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden'>
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form onSubmit={handleSubmit} className='mt-12 flex flex-col gap-8'>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              required
              placeholder='Your name'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              required
              placeholder='you@company.com'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              required
              placeholder='Tell us about your project'
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          <button
            type='submit'
            disabled={status === "sending"}
            className='bg-accent py-3 px-8 rounded-xl outline-none w-fit text-primary font-heading font-bold shadow-md shadow-primary disabled:opacity-60'
          >
            {status === "sending" ? "Sending..." : "Send"}
          </button>

          {status === "success" && (
            <p className='text-accent text-[14px]'>
              Thanks — we'll get back to you shortly.
            </p>
          )}
          {status === "error" && (
            <p className='text-red-400 text-[14px]'>
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 flex flex-col gap-4 justify-center'
      >
        {brand.availabilityNote && (
          <div className='flex items-center gap-3 bg-tertiary rounded-2xl px-6 py-4 text-secondary text-[14px]'>
            <MapPin className='w-4 h-4 text-accent shrink-0' />
            {brand.availabilityNote}
          </div>
        )}

        <div className='bg-tertiary rounded-2xl p-6 flex flex-col gap-5'>
          {contactGuarantees.map((item) => (
            <div key={item.id} className='flex items-start gap-3'>
              <div className='w-9 h-9 rounded-full bg-black-200 flex items-center justify-center shrink-0'>
                <item.icon className='w-4 h-4 text-accent' />
              </div>
              <div>
                <p className='text-white font-semibold text-[15px]'>
                  {item.title}
                </p>
                <p className='text-secondary text-[13px] leading-relaxed mt-0.5'>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {team.pms.map((pm) => (
          <div
            key={pm.id}
            className='bg-tertiary rounded-2xl p-6 flex items-center gap-4'
          >
            <div className='w-14 h-14 rounded-full bg-black-200 flex items-center justify-center overflow-hidden shrink-0'>
              {pm.photo ? (
                <img
                  src={pm.photo}
                  alt={pm.name}
                  className='w-full h-full object-cover'
                />
              ) : (
                <Users className='w-6 h-6 text-secondary' />
              )}
            </div>
            <div className='flex-1'>
              <p className='text-white font-semibold text-[16px]'>
                {pm.name}
              </p>
              <p className='text-secondary text-[13px]'>{pm.role}</p>
            </div>
            {pm.linkedinUrl && (
              <a
                href={pm.linkedinUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-secondary hover:text-accent transition-colors'
                aria-label={`${pm.name} on LinkedIn`}
              >
                <Linkedin className='w-5 h-5' />
              </a>
            )}
          </div>
        ))}

        {brand.contactEmail && (
          <a
            href={`mailto:${brand.contactEmail}`}
            className='flex items-center gap-3 text-secondary hover:text-accent transition-colors text-[14px] mt-2'
          >
            <Mail className='w-4 h-4' /> {brand.contactEmail}
          </a>
        )}
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
