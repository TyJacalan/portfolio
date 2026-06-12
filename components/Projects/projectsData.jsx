import React from "react";
import Link from "next/link";

export const projectsData = {
  runnersverdict: {
    id: "runnersverdict",
    title: "Runner's Verdict",
    links: {
      live: "https://runnersverdict.run/posts",
    },
    description: (
      <p>
        A blog and content management system for consolidated research on
        running shoes.
      </p>
    ),
    technologies: [
      "Ruby on Rails",
      "PostgreSQL",
      "Kamal",
      "Hotwire",
      "TailwindCSS",
      "Chartkick",
      "Ransack",
      "Pagy",
      "Pundit",
      "Rollify",
      "Geocoder",
      "Resend",
      "Ruby Vips",
    ],
    thumbnail: "/projects/runnersverdict-thumbnail.png",
    image: "/projects/runnersverdict.avif",
    highlights: (
      <>
        <h3 className="text-xl">About The Project</h3>
        <p>
          I&apos;m an avid long distance runner. If I&apos;m not programming,
          I&apos;m running. And if I&apos;m not running or programming, I&apos;m
          diving in too deep on running gear and apparel. Depending on what
          you&apos;re looking for, this can take a lot of time, especially if
          you&apos;re like me and what to get all angles of information. With
          this problem, I saw the opportunity to develop a blog with
          consolidated research from reviewers across the internet as well as
          crowdsourced reviews from everyone else.
          <br></br>
          <br></br>
          Runner&apos;s Verdict has a content management system for admins to
          add and manage content for shoes, reviews, reviewers, and posts. I use
          Rails built-in authentication with Pundit and Rollify for user
          authentication and roles; Chartkick, Ransack, and Pagy for data
          visualization, querying, and pagination.
          <br></br>
          <br></br>A key feature of Runner&apos;s Verdict is crowdsourcing
          reviews. Each blog post has a form that any unauthenticated user can
          submit. I&apos;ve added two measures against spam and bots: IP-based
          rate limiting and Cloudflare&apos;s Turnstile Captcha system.
          <br></br>
          <br></br>
          Another key feature are dynamic affiliate links, which are the main
          source for the project to recoup some of the associated costs. Using
          Geocoder, the an appropriate affiliate link is selected based on the
          user&apos;s geolocation.
          <br></br>
          <br></br>
          Runner&apos;s Verdict is deployed on a Dockerized container using
          Kamal on my homeserver based in the Philippines.
        </p>
      </>
    ),
  },
  eightybeforesixty: {
    id: "eightybeforesixty",
    title: "Eighty Before Sixty",
    description:
      "A content management system and blog for traveller with a mission",
    technologies: [
      "Node",
      "NextJS",
      "MongoDB",
      "Payload CMS",
      "Typescript",
      "TailwindCSS",
      "Framer Motion",
      "Dotted Map",
    ],
    thumbnail: "/projects/eightybeforesixty-thumbnail.png",
    image: "/projects/eightybeforesixty.avif",
    highlights: (
      <>
        <h3 className="text-xl">About The Project</h3>
        <p>
          The main goal of the project was to migrate the client&apos;s existing
          blog from Wordpress. The client was a non-tech savvy frequent flier
          managing several businesses. With this profile, I chose to build the
          platform with ease of use as the main priority; hence why I chose
          Payload CMS with the intention of &quot;not reinventing the
          wheel&quot; and having a ready-made solution to the content management
          system. A key feature of this project is the world map that highlights
          the current travel destinations of the client and links to the
          corresponding blog post.
        </p>
      </>
    ),
  },
  raceresults: {
    id: "raceresults",
    title: "Race Results",
    description: `A national database and ranking system for middle to long distance 
      running across the Philippines.`,
    technologies: [
      "Ruby on Rails",
      "PostgreSQL",
      "Tanstack Start",
      "Tailwind CSS",
      "Shadcn",
      "ReactQuery",
      "Axios",
      "Zod",
      "Devise",
      "Solid Queue",
      "Kamal",
    ],
    thumbnail: "/projects/raceresults-thumbnail.png",
    image: "/projects/raceresults.avif",
    highlights: (
      <>
        <h3 className="text-xl">About The Project</h3>
        <p>
          Race Results (unofficial name) is an ongoing pet project that will one
          day be the national database for official race results in the
          Philippines. Deeply inspired by the{" "}
          <Link
            href="https://www.powerof10.uk/ target="
            target="_blank"
            className="underline"
          >
            Power of 10 UK
          </Link>{" "}
          , Race Results PH maintains consolidated race results from an
          otherwise clustered system with multiple official websites.
          <br></br>
          <br></br>
          The application was built using a separate backend built on Ruby on
          Rails and Postgres; and frontend built on Typescript and Tanstack
          Start. Race Results has a powerful search system built with Ransack
          and Pagy that allows filtering an array of tables and complex
          relations between athletes, races, and race categories.
          <br></br>
          <br></br>
          Race Results is deployed on a Dockerized container using Kamal on my
          homeserver based in the Philippines.
        </p>
      </>
    ),
  },
  cebuasap: {
    id: "cebuasap",
    title: "Cebu Asap Advertising & Events",
    description: `A landing page for a company seeking to pioneer the future of events and
      advertising, crafting immersive experiences and cutting-edge campaigns 
      that brings brands to life and captivate diverse audiences.`,
    links: {
      github: "https://github.com/TyJacalan/asap",
      live: "https://www.asapcebu.ph/",
    },
    technologies: ["NextJS", "Typescript", "TailwindCSS", "Aceternity"],
    thumbnail: "/projects/asapcebu-thumbnail.png",
    image: "/projects/asapcebu.avif",
    highlights: (
      <>
        <p>
          Since it&apos;s founding in 1994, Cebu Asap Advertising and Events has
          established itself as the creative powerhouse of the VisMin region
          with a clientele that includes some of the countries largest companies
          including Toyota, PLDT, and the Department of Tourism.
        </p>
        <p>
          Cebu Asap Advertising and Events approached me while they were
          rebranding. Their goal was clear: they needed a website that would
          reflect their innovative spirit and long-standing reputation for
          excellence. I sought a design that would be sleek, modern, and align
          with their values. The website aims to blend their rich history with
          thier forward-thinking vision, ensuring that they remain at the
          forefront of the industry.
        </p>
      </>
    ),
  },
  erp: {
    id: "erp",
    title: "Enterprise Resource Planning System Project",
    description: `A MVP for an all-in-one application to manage company resources and
      complex workflows.`,
    technologies: ["Ruby on Rails", "Turbo Stimulus", "Tailwind CSS", "Shadcn"],
    thumbnail: "/projects/erp.png",
    image: "/projects/erp.jpeg",
    highlights: (
      <>
        <h3 className="text-xl">Highlights</h3>
        <h4 className="font-bold">User Role System</h4>
        <p>
          To manage user roles and access control, I used the{" "}
          <Link
            href="https://github.com/varvet/pundit"
            target="_blank"
            className="underline"
          >
            Pundit Gem
          </Link>
          . This allowed me to define and enforce permissions for different user
          types. To maintain control over user creation, I disabled public user
          registration and implemented an invitation-only system.
        </p>
        <h4 className="font-bold">Task Management System</h4>
        <p>
          The ERP System I developed serves a company with 50+ clients and over
          100 employees. Each client has a dedicated team, and users can be
          assigned to multiple clients. To streamline task delegation, I created
          a robust task management system that supports bulk task creation,
          allowing tasks to be efficiently assigned to various clients and users
          simultaneously.
        </p>
        <h4 className="font-bold">Complex Querying System</h4>
        <p>
          The application features intricate model associations, such as Clients
          being associated with Organizations, which can have headquarters and
          offices built through Locations. To handle these complex
          relationships, I integrated{" "}
          <Link
            href="https://github.com/activerecord-hackery/ransack"
            target="_blank"
            className="underline"
          >
            Ransack
          </Link>{" "}
          , enabling advanced search and filtering capabilities across the
          interconnected models.
        </p>
      </>
    ),
  },
};
