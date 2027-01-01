import { getAllPosts, getSinglePost } from "@/utils/mdx";

import { Code } from "@/components/code";
import { Header } from "@/components/header";
import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import { cache } from "react";
import { contentMetadata } from "@/utils/site";
import { getMDXComponent } from "mdx-bundler/client";

export const revalidate = 43200; // revalidate every 12 hour
export const dynamicParams = false; // ukjente slugs skal gi 404, ikke 500

export async function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

const getPost = cache(async (slug: string) => {
  const post = await getSinglePost(slug);
  return post;
});

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const { frontmatter } = await getPost(slug);

  return contentMetadata(frontmatter.title, `/posts/${slug}`);
}

export default async function Post(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const post = await getPost(params.slug);

  const Component = getMDXComponent(post.code);

  return (
    <>
      <Header imageName={post.frontmatter.image} path="/images/posts/" />
      <main>
        <h2 className="title">{post.frontmatter?.title}</h2>
        <div className="content-layout">
          <div className="content">
            <Component
              components={{
                Code,
              }}
            />
          </div>
          {post.frontmatter?.tech ? (
            <div className="sidebar">
              <h2>Teknologier</h2>

              <ul>
                {post.frontmatter?.tech?.map((tech: string) => (
                  <li key={tech}>
                    <Icon name={tech} key={tech} /> <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </main>
    </>
  );
}
