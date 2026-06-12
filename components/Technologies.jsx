import React from "react";
import { motion } from "framer-motion";

import { RiNextjsLine } from "react-icons/ri";
import {
  SiCss,
  SiDigitalocean,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiNeovim,
  SiPostgresql,
  SiReact,
  SiRuby,
  SiRubyonrails,
  SiSass,
  SiTailwindcss,
} from "react-icons/si";
import { GrMysql } from "react-icons/gr";
import { VscAzure } from "react-icons/vsc";

import { useBreakpointMultiplier } from "@/utils/hooks";

const technologyItems = [
  {
    name: "Ruby",
    logo: <SiRuby />,
  },
  {
    name: "Ruby on Rails",
    logo: <SiRubyonrails />,
  },
  {
    name: "Kotlin",
    logo: <SiKotlin />,
  },
  {
    name: "JavaScript",
    logo: <SiJavascript />,
  },
  {
    name: "ReactJs",
    logo: <SiReact />,
  },
  {
    name: "NextJs",
    logo: <RiNextjsLine />,
  },
  {
    name: "HTML5",
    logo: <SiHtml5 />,
  },
  {
    name: "CSS3",
    logo: <SiCss />,
  },
  {
    name: "Tailwind CSS",
    logo: <SiTailwindcss />,
  },
  {
    name: "Sass",
    logo: <SiSass />,
  },
  {
    name: "Postgresql",
    logo: <SiPostgresql />,
  },
  {
    name: "Sql",
    logo: <GrMysql />,
  },
  {
    name: "Git",
    logo: <SiGit />,
  },
  {
    name: "Digital Ocean",
    logo: <SiDigitalocean />,
  },
  {
    name: "Azure",
    logo: <VscAzure />,
  },
  {
    name: "Neovim",
    logo: <SiNeovim />,
  },
];

const Technologies = () => {
  const dynamicXPosition = useBreakpointMultiplier();
  const [itemsPerRow, setItemsPerRow] = React.useState(16);

  React.useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 540) setItemsPerRow(16);
      else setItemsPerRow(8);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const rows = [];
  for (let i = 0; i < technologyItems.length; i += itemsPerRow) {
    rows.push(technologyItems.slice(i, i + itemsPerRow));
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="flex flex-col justify-center gap-8 h-full w-full px-4 overflow-hidden"
    >
      {rows.map((row, rowIndex) => (
        <ul
          key={rowIndex}
          className="relative text-lg md:text-2xl lg:text-4xl"
          style={
            itemsPerRow === 8
              ? {
                  width: `calc(${dynamicXPosition * (row.length - 1)}px + 1em)`,
                  margin: "0 auto",
                }
              : {}
          }
        >
          {row.map((item, colIndex) => {
            const index = rowIndex * itemsPerRow + colIndex;
            return (
              <motion.li
                initial={{ x: 0 }}
                whileInView={{ x: dynamicXPosition * colIndex }}
                transition={{
                  type: "tween",
                  duration: 0.8 * (index / 10),
                  delay: 0.4,
                }}
                key={item.name}
                className="absolute top-1/2 -translate-y-1/2 bg-primary"
                style={{ zIndex: index }}
              >
                {item.logo}
              </motion.li>
            );
          })}
        </ul>
      ))}
    </motion.div>
  );
};

export default Technologies;
