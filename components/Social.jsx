import Link from "next/link"

import { FaGithub, FaLinkedinIn, FaFacebook, FaInstagram } from "react-icons/fa"

const socials = [
    { icon: <FaGithub/>, label: "GitHub", path: "https://github.com/AlbertLlica" },
    { icon: <FaLinkedinIn/>, label: "LinkedIn", path: "https://www.linkedin.com/in/albert-llica-alvarez" },
    { icon: <FaFacebook/>, label: "Facebook", path: "https://www.facebook.com/albert.llica" },
    { icon: <FaInstagram/>, label: "Instagram", path: "https://www.instagram.com/albert_llica" },
];

const Social = ({containerStyles, iconStyles}) => {
  return <div className={containerStyles}>
    {socials.map((item, index) => {
      return (
        <Link
          key={index}
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className={iconStyles}
        >
          {item.icon}
        </Link>
      )
    })}
  </div>
}

export default Social