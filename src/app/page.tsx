import "@/styles/front-page.css";
import "@/styles/hero.css";

import { Hero } from "@/components/hero";
import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { ProjectCard } from "@/components/project-card";
import { getAllPosts } from "@/utils/mdx";
import { getAllProjects } from "@/utils/project-mdx";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

async function getProjects() {
  const projects = getAllProjects();

  return projects;
}
async function getPosts() {
  const posts = getAllPosts();

  return posts;
}

export default async function Home() {
  const projects = await getProjects();
  const posts = await getPosts();

  return (
    <>
      <Hero />
      <main className="main-layout">
        <div></div>
        <div>
          {/* me */}
          <section>
            <div className="section-me tear">
              <article className="me">
                <h2 className="greet">Om meg</h2>
                <p>
                  Jeg er innehaver av Tjernstad Utvikling og selvlært hobby
                  utvikler. I tillegg til egen lesing har jeg fullført og
                  bestått et javascript kurs ved{" "}
                  <a
                    href="https://teamtreehouse.com/techdegree/full-stack-javascript"
                    rel="nofollow"
                    target="_blank"
                  >
                    treehouse
                  </a>
                  .
                </p>
                <p>
                  Til vanlig er jeg elsikkerhetsingeniør med fagbrev som
                  elektriker utvidet med fagskoleingeniør elektro.
                </p>
                <p>
                  Og viktigst, jeg er også pappa til ei nydelig jente, bare se
                  bildet øverst!!
                </p>
              </article>
            </div>
          </section>

          {/* projects */}
          <section className="project" id="prosjekter">
            <h2 className="title">Prosjekter</h2>
            <div className="post-wrapper">
              {projects
                .sort((a, b) => a.frontmatter.order - b.frontmatter.order)
                .map((project) => (
                  <ProjectCard project={project} key={project.slug} />
                ))}
            </div>
          </section>
          {/* posts */}
          <section className="post" id="innlegg">
            <h2 className="title">Innlegg</h2>
            <div className="post-wrapper">
              <div className="blank-post"></div>
              {posts
                // .sort((a, b) => a.frontmatter.order - b.frontmatter.order)
                .map((post) => (
                  <PostCard post={post} key={post.slug} />
                ))}
            </div>
          </section>
        </div>
        <div></div>
      </main>
    </>
  );
}
