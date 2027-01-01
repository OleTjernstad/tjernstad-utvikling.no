import { Icon } from "./icon";
import Image from "next/image";
import Link from "next/link";
import { shuffle } from "@/utils/shuffle";

interface ProjectCardProps {
  project: {
    frontmatter: {
      [key: string]: any;
    };
    slug: string;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  const tech = shuffle(project.frontmatter?.lang);
  return (
    <Link href={`projects/${project.slug}`}>
      <article className="project card-bg scale-hover card-border-radius">
        <div className="image-wrapper image-gradient">
          <Image
            width={200}
            height={200}
            // Følger kolonnene i section.project (front-page.css)
            sizes="(min-width: 1630px) 33vw, (min-width: 1110px) 50vw, (min-width: 901px) 100vw, (min-width: 701px) 50vw, 100vw"
            className="image card-border-radius-top"
            src={`/images/projects/${project.frontmatter.image}`}
            alt={`illustrasjonsbilde av ${project.frontmatter.title}`}
          />
        </div>
        <div className="text-wrapper">
          <div className="tech-icons">
            {tech?.slice(0, 4).map((lang: string) => (
              <Icon name={lang} key={lang} showName />
            ))}
          </div>

          <h3>{project.frontmatter.title}</h3>
        </div>
      </article>
    </Link>
  );
}
