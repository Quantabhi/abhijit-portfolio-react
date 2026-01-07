import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";

const Navbar = () => {
  const [showIcons, setShowIcons] = useState(false);

  useEffect(() => {
    const aboutSection = document.getElementById("About");

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowIcons(entry.isIntersecting);
      },
      { threshold: 0.3 } // 30% of About visible
    );

    if (aboutSection) observer.observe(aboutSection);

    return () => {
      if (aboutSection) observer.unobserve(aboutSection);
    };
  }, []);

  return (
    <nav  id="icon" className="fixed">

      {/* ICONS – show ONLY in About */}
      {showIcons && (
        <div id="ichov" className="flex items-center justify-center ">
          <a href="https://github.com/yourusername">
            <FaGithub size={50} />
          </a>
          <a href="https://linkedin.com/in/yourusername">
            <FaLinkedin size={50} />
          </a>
          <a href="https://twitter.com/yourusername">
                      <FaXTwitter size={50} />
                  </a>
                    <a href="https://twitter.com/yourusername">
                      <BsInstagram size={50} />
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
