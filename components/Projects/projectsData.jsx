import React from "react";
import Link from "next/link";

export const projectsData = {
  avionfi: {
    id: "avionfi",
    title: "AvionFi",
    description: (
      <p>
        A stock trading application that leverages real-world stock market information data from{" "}
        <Link href="https://github.com/dblock/iex-ruby-client" target="_blank" className="underline">
          IEX api
        </Link>.
      </p>
    ),
    technologies: ["Ruby on Rails", "Turbo Stimulus", "Tailwind CSS", "Shadcn"],
    thumbnail: "/projects/avionfi.png",
    image: "/projects/avionfi.jpeg",
    highlights: (
      <>
        <h3 className="text-xl">Highlights</h3>
        <h4 className="font-bold">User Authentication</h4>
        <p>
          I used the{" "}
          <Link href="https://github.com/heartcombo/devise" target="_blank" className="underline">
            Devise Gem
          </Link>{" "}
          to set up authentication, complete with email confirmation. I customized the Devise controllers to create separate authentication routes for traders and admins.
        </p>
        <h4 className="font-bold">Admin Console</h4>
        <p>
          Admins have a dedicated console where they can perform all the CRUD actions they need for different models. I used ActiveMailer to send email notifications for certain actions and built an admin dashboard with{" "}
          <Link href="https://chartkick.com/" target="_blank">
            Chartkick
          </Link>{" "}
          to display key data visually.
        </p>
        <h4 className="font-bold">Transaction System</h4>
        <p>
          I used ActiveRecord Transacions to manage buying and selling stocks. This system maps stocks, create transactions, and updates the user&apos;s wallet balance efficiently.
        </p>
      </>
    ),
    footer: (
      <p>
        AvionFi was a duo project with{" "}
        <Link href="https://github.com/cimafrancamae" target="_blank" className="underline">
          Mae Ann Cimafranca,
        </Link>{" "}
        who implemented the portfolio and stock market views, including displaying real-time prices, charts, and news.
      </p>
    )
  },
  skillsetgo: {
    id: "skillsetgo",
    title: "SkillSetGo",
    description: "An appointment scheduling app tailored specifically for freelancers and clients in the Philippines.",
    technologies: ["Ruby on Rails", "Turbo Stimulus", "Tailwind CSS", "Shadcn"],
    thumbnail: "/projects/skillsetgo.png",
    image: "/projects/skillsetgo.jpeg",
    highlights: (
      <>
        <h3 className="text-xl">Highlights</h3>
        <h4 className="font-bold">Booking System</h4>
        <p>
          I built an appointment booking system, with a feature-rich calendar. Users can book appointments across multiple dates and freelancers to block specific dates. I used{" "}
          <Link href="https://github.com/activerecord-hackery/ransack" target="_blank" className="underline">
            Ransack
          </Link>{" "}
          and{" "}
          <Link href="https://github.com/kaminari/kaminari" target="_blank" className="underline">
            Kaminari
          </Link>{" "}
          for search and pagination of appointments.
        </p>
        <h4 className="font-bold">Payment Integration</h4>
        <p>
          I developed a ruby client for the{" "}
          <Link href="https://developers.paymongo.com/" target="_blank" className="underline">
            Paymongo API
          </Link>
          , implementing their Payment Intent workflow. This allowed us to create a custom payment system for booking appointments.
        </p>
        <h4 className="font-bold">Notification System</h4>
        <p>
          I developed a notification system from scratch that enabled users to receive notifications related to their appointments.
        </p>
      </>
    ),
    footer: (
      <p>
        SkillSetGo also includes user profile management, freelancer service management, email notifications, ratings and reviews, and a user role system. The full list of contributors for SkillSetGo can be found{" "}
        <Link href="https://github.com/TyJacalan/booking-app/graphs/contributors" target="_blank" className="underline">
          here
        </Link>.
      </p>
    )
  },
  rooms: {
    id: "rooms",
    title: "Rooms",
    description: "A messaging application that uses an API built by Avion School",
    technologies: ["ReactJs", "Tailwind CSS", "Shadcn", "Axios"],
    thumbnail: "/projects/rooms.png",
    image: "/projects/rooms.jpeg",
    highlights: (
      <>
        <h3 className="text-xl">Highlights</h3>
        <h4 className="font-bold">User Authentication</h4>
        <p>
          Implemented user authentication using React Router to control access to different parts of the application.
        </p>
        <h4 className="font-bold">Messaging and Channel Creation</h4>
        <p>
          Built messaging and channel creation features using React Hooks for efficient state management. Users can create new channels, add other users to channels, send direct messages, and communicate within channels.
        </p>
        <h4 className="font-bold">API handling</h4>
        <p>
          Used the Provider Pattern to manage API interactions and data flow within the application, helping in maintaining a clean codebase and efficient data management.
        </p>
      </>
    )
  },
  cebuasap: {
    id: "cebuasap",
    title: "Cebu Asap Advertising & Events",
    description: "A landing page for a company seeking to pioneer the future of events and advertising, crafting immersive experiences and cutting-edge campaigns that brings brands to life and captivate diverse audiences.",
    links: {
      github: "https://github.com/TyJacalan/asap",
      live: "https://www.asapcebu.ph/"
    },
    technologies: ["NextJS", "Typescript", "TailwindCSS", "Aceternity"],
    thumbnail: "/projects/cebuasap.png",
    image: "/projects/cebuasap.jpeg",
    highlights: (
      <>
        <p>
          Since it&apos;s founding in 1994, Cebu Asap Advertising and Events has established itself as the creative powerhouse of the VisMin region with a clientele that includes some of the countries largest companies including Toyota, PLDT, and the Department of Tourism.
        </p>
        <p>
          Cebu Asap Advertising and Events approached me while they were rebranding. Their goal was clear: they needed a website that would reflect their innovative spirit and long-standing reputation for excellence. I sought a design that would be sleek, modern, and align with their values. The website aims to blend their rich history with thier forward-thinking vision, ensuring that they remain at the forefront of the industry.
        </p>
      </>
    )
  },
  erp: {
    id: "erp",
    title: "Enterprise Resource Planning System Project",
    description: "A MVP for an all-in-one application to manage company resources and complex workflows.",
    technologies: ["Ruby on Rails", "Turbo Stimulus", "Tailwind CSS", "Shadcn"],
    thumbnail: "/projects/erp.png",
    image: "/projects/erp.jpeg",
    highlights: (
      <>
        <h3 className="text-xl">Highlights</h3>
        <h4 className="font-bold">User Role System</h4>
        <p>
          To manage user roles and access control, I used the{" "}
          <Link href="https://github.com/varvet/pundit" target="_blank" className="underline">
            Pundit Gem
          </Link>. This allowed me to define and enforce permissions for different user types. To maintain control over user creation, I disabled public user registration and implemented an invitation-only system.
        </p>
        <h4 className="font-bold">Task Management System</h4>
        <p>
          The ERP System I developed serves a company with 50+ clients and over 100 employees. Each client has a dedicated team, and users can be assigned to multiple clients. To streamline task delegation, I created a robust task management system that supports bulk task creation, allowing tasks to be efficiently assigned to various clients and users simultaneously.
        </p>
        <h4 className="font-bold">Complex Querying System</h4>
        <p>
          The application features intricate model associations, such as Clients being associated with Organizations, which can have headquarters and offices built through Locations. To handle these complex relationships, I integrated{" "}
          <Link href="https://github.com/activerecord-hackery/ransack" target="_blank" className="underline">
            Ransack
          </Link>{" "}
          , enabling advanced search and filtering capabilities across the interconnected models.
        </p>
      </>
    )
  }
};
