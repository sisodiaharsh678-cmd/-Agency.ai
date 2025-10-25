
import React from "react";
import assets from "../assets/assets";






const Hero = () => {
  

  return (
    <div div 
      id="hero"
      className="flex flex-col items-center gap-6 px-4 sm:px-12
      lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white"
    >

      <div
        className="inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <img className="w-20" src={assets.group_profile} alt="" />
        <p className="text-xs font-medium">Trusted by 10K+ People</p>
      </div>
      
      {/* rest of your hero content... */}
    </div>
  );
};

export default Hero;
