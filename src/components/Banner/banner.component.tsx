import React from "react";
import { motion } from "framer-motion";
import TypeWriter from "../TypeWriter/typeWriter.component";

const Banner = () => {
  return (
    <section
      id="home"
      className="max-w-contentContainer py-10 mdl:py-24 flex flex-col gap-1 xl:gap-4 lgl:gap-3 mdl:gap-3 mdl:px-10 xl:px-4 font-inter tracking-wide">
      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-base mdl:text-lg xl:text-2xl lgl:text-xl text-primary-purple font-extrabold">
        Hi, I&apos;m
      </motion.p>
      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="text-4xl xl:text-7xl lgl:text-6xl mdl:text-5xl font-extrabold">
        HARUKA!
      </motion.h1>
      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="text-xl xl:text-5xl lgl:text-4xl mdl:text-3xl text-primary-purple font-black">
        Full-Stack Developer
      </motion.p>
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex flex-row font-montserrat">
        <p className="font-bold text-xs sml:text-base xl:text-2xl lgl:text-xl mdl:text-lg flex items-center">
          I enjoy
        </p>
        <TypeWriter />
      </motion.div>
    </section>
  );
};

export default Banner;
