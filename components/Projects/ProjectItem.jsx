import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { Chip, Separator } from "@/components/Common";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/Common/Dialog";

import { FaGithub } from "react-icons/fa";

const ProjectItem = ({ project, children }) => {
  return (
    <Dialog>
      <DialogTrigger className="h-full w-full">
        {children}
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>{project.title}</DialogTitle>
        <DialogDescription>
          <div className="flex flex-col gap-4 mt-4 text-sm text-center">
            {project.links && (
              <div className="flex flex-row items-center justify-center gap-4">
                {project.links.github && (
                  <Link href={project.links.github} target="_blank">
                    <FaGithub className="text-lg" />
                  </Link>
                )}
                {project.links.live && (
                  <Link
                    href={project.links.live}
                    target="_blank"
                    className="underline hover:font-semibold"
                  >
                    Live
                  </Link>
                )}
              </div>
            )}
            
            {project.description && (
              <div className="text-muted">
                {project.description}
              </div>
            )}

            {project.technologies && (
              <div className="flex flex-row flex-wrap justify-center gap-2 text-xs">
                {project.technologies.map((technology, index) => (
                  <Chip key={index}>{technology}</Chip>
                ))}
              </div>
            )}

            {project.image && (
              <div className="h-auto w-fit mx-auto overflow-hidden rounded-md mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  height={360}
                  width={500}
                  className="object-cover"
                />
              </div>
            )}

            {project.highlights && (
              <div className="flex justify-center">
                <div className="flex flex-col items-center gap-4 mb-6">
                  {project.highlights}
                </div>
              </div>
            )}

            {project.footer && (
              <>
                <Separator />
                <div className="mb-6">
                  {project.footer}
                </div>
              </>
            )}
          </div>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectItem;
