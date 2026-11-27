import React, { useEffect, useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { ArrowUpRight, LayoutGrid, GalleryHorizontal } from "lucide-react";
import { assets } from "../assets/assets";

const projects = [
  {
    title: "MatchToCollege Web Platform",
    category: "ai",
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB", "Redis"],
    description:
      "Production-grade AI college admissions and guidance platform featuring university comparisons, personalized matching, fast REST APIs, and Redis caching.",
    image: assets.matchtocollege,
    link: "https://matchtocollege.com",
  },
  {
    title: "RAG Document Q&A Platform",
    category: "ai",
    tags: ["Next.js", "Node.js", "Vector DB", "OpenAI API"],
    description:
      "AI-powered platform that lets users upload documents and get accurate, context-aware answers using RAG, Vector Databases, and the OpenAI API with semantic search and streaming responses.",
    image: assets.rag,
    link: "https://github.com/vishal050506",
  },
  {
    title: "Scalable Job Queue System",
    category: "backend",
    tags: ["Node.js", "Redis", "BullMQ", "MongoDB"],
    description:
      "High-performance backend with Redis caching, rate limiting, and BullMQ background jobs for async processing, retries, and scheduled tasks built on Express.js and MongoDB.",
    image: assets.jobqueue,
    link: "https://github.com/vishal050506",
  },
  {
    title: "AI Career Coach",
    category: "ai",
    tags: ["React", "OpenAI API", "Tailwind CSS"],
    description:
      "AI-driven career platform with personalized recommendations using React and the OpenAI API, plus gamified CareerCoins to boost user engagement.",
    image: assets.ai,
    link: "https://github.com/vishal050506/AI_Career_Coach/tree/main",
  },
  {
    title: "Battery Management System App",
    category: "mobile",
    tags: ["React Native", "Android", "iOS", "IoT"],
    description:
      "Cross-platform mobile application for real-time battery telemetry, diagnostics, and monitoring developed with React Native and custom native modules.",
    image: assets.app,
    link: "https://github.com/vishal050506/BMS-IOS-ANDROID-APP/tree/secondary",
  },
  {
    title: "Traditional Women's Wear E-commerce",
    category: "web",
    tags: ["MERN Stack", "Tailwind CSS", "Stripe"],
    description:
      "Full-stack MERN e-commerce platform for ethnic women's wear, featuring customizable sizing, cart management, and secure checkout integration.",
    image: assets.trad,
    link: "https://github.com/vishal050506/client-ecomm",
  },
  {
    title: "Interactive Online Code Editor",
    category: "web",
    tags: ["React", "JavaScript", "Web APIs"],
    description:
      "Dynamic online code editor enabling real-time previewing and compiling of HTML, CSS, and JavaScript with live output and downloadable code snippets.",
    image: assets.codeeditor,
    link: "https://github.com/vishal050506/Codeeditor",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & RAG" },
  { id: "backend", label: "Backend & Systems" },
  { id: "mobile_web", label: "Mobile & Web Apps" },
];

const Projects = () => {
  const [animate, setAnimate] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState("marquee"); // 'marquee' or 'grid'

  useEffect(() => {
    setAnimate(true);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "mobile_web")
      return p.category === "mobile" || p.category === "web";
    return p.category === activeCategory;
  });

  const getDisplayList = () => {
    if (filteredProjects.length === 0) return [];
    if (filteredProjects.length < 4) {
      return filteredProjects
        .concat(filteredProjects)
        .concat(filteredProjects)
        .concat(filteredProjects);
    }
    return filteredProjects.concat(filteredProjects);
  };

  const renderProjectCard = (project, index, isMarquee = false) => (
    <ProjectCard
      key={`${project.title}-${index}`}
      onMouseMove={handleMouseMove}
      $isGrid={!isMarquee}
      className={
        animate && isMarquee
          ? `animate-card delay-${index % filteredProjects.length}`
          : ""
      }
    >
      <a href={project.link} target="_blank" rel="noopener noreferrer">
        <ImageWrapper>
          <Image src={project.image} alt={project.title} />
        </ImageWrapper>
      </a>
      <ProjectInfo>
        {project.tags && (
          <TagContainer>
            {project.tags.map((tag, tIdx) => (
              <Tag key={tIdx}>{tag}</Tag>
            ))}
          </TagContainer>
        )}
        <TitleRow>
          <h3>{project.title}</h3>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="link-icon"
            aria-label="View Project"
          >
            <ArrowUpRight size={16} />
          </a>
        </TitleRow>
        <p>{project.description}</p>
      </ProjectInfo>
    </ProjectCard>
  );

  return (
    <Section id="projects">
      <TitleWrapper>
        <p>Featured Projects</p>
        <h2>Bringing Ideas to Life — One Project at a Time</h2>
      </TitleWrapper>

      {/* Interactive Controls Bar: Category Filter Pills + View Mode Switcher */}
      <ControlsContainer>
        <FilterPillsWrapper>
          {categories.map((cat) => {
            const count =
              cat.id === "all"
                ? projects.length
                : cat.id === "mobile_web"
                ? projects.filter(
                    (p) => p.category === "mobile" || p.category === "web"
                  ).length
                : projects.filter((p) => p.category === cat.id).length;

            const isActive = activeCategory === cat.id;

            return (
              <FilterPill
                key={cat.id}
                $active={isActive}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="count-badge">{count}</span>
              </FilterPill>
            );
          })}
        </FilterPillsWrapper>

        {/* View Mode Switcher */}
        <ViewModeSwitch>
          <button
            onClick={() => setViewMode("marquee")}
            className={viewMode === "marquee" ? "active" : ""}
            title="Auto-scroll Marquee View"
            aria-label="Carousel View"
          >
            <GalleryHorizontal size={17} />
            <span className="hidden sm:inline">Carousel</span>
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={viewMode === "grid" ? "active" : ""}
            title="Interactive Grid View"
            aria-label="Grid View"
          >
            <LayoutGrid size={17} />
            <span className="hidden sm:inline">Grid</span>
          </button>
        </ViewModeSwitch>
      </ControlsContainer>

      {/* Projects Display: Grid or Marquee */}
      {viewMode === "grid" ? (
        <GridWrapper>
          {filteredProjects.map((project, index) =>
            renderProjectCard(project, index, false)
          )}
        </GridWrapper>
      ) : (
        <CarouselWrapper>
          <Marquee>
            <MarqueeGroup>
              {getDisplayList().map((project, index) =>
                renderProjectCard(project, index, true)
              )}
            </MarqueeGroup>
          </Marquee>
        </CarouselWrapper>
      )}
    </Section>
  );
};

export default Projects;

// Animations
const dropIn = keyframes`
  from { transform: translateY(-40px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const scrollX = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

// Styled Components
const Section = styled.section`
  background-color: #000;
  color: white;
  padding: 4rem 1rem;
  text-align: center;
`;

const TitleWrapper = styled.div`
  margin-bottom: 2rem;
  p {
    font-size: 1.25rem;
    color: #60a5fa;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
  h2 {
    font-size: 2.25rem;
    font-weight: bold;
    margin-top: 0.5rem;
  }
`;

const ControlsContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto 2.5rem;
  display: flex;
  flex-direction: column;
  sm-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 1rem;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

const FilterPillsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
`;

const FilterPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.9rem;
  border-radius: 9999px;
  font-size: 0.825rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${(props) =>
    props.$active ? "rgba(59, 130, 246, 0.2)" : "#141416"};
  color: ${(props) => (props.$active ? "#60a5fa" : "#9ca3af")};
  border: 1px solid
    ${(props) => (props.$active ? "#3b82f6" : "rgba(255, 255, 255, 0.08)")};

  &:hover {
    color: #ffffff;
    border-color: #3b82f6;
  }

  .count-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.1rem 0.4rem;
    border-radius: 9999px;
    background: ${(props) =>
      props.$active ? "#2563eb" : "rgba(255, 255, 255, 0.1)"};
    color: #ffffff;
  }
`;

const ViewModeSwitch = styled.div`
  display: inline-flex;
  align-items: center;
  background: #141416;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 9999px;
  padding: 0.25rem;
  gap: 0.25rem;

  button {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.35rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.8rem;
    font-weight: 500;
    color: #9ca3af;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      color: #ffffff;
    }

    &.active {
      background: #2563eb;
      color: #ffffff;
      box-shadow: 0 0 12px rgba(37, 99, 235, 0.4);
    }
  }
`;

const GridWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const CarouselWrapper = styled.div`
  width: 100%;
  overflow: hidden;
  max-width: 1400px;
  margin: 0 auto;
`;

const Marquee = styled.div`
  display: flex;
  overflow: hidden;
  mask-image: linear-gradient(
    to right,
    transparent,
    black 5%,
    black 95%,
    transparent
  );

  &:hover > div {
    animation-play-state: paused;
  }
`;

const MarqueeGroup = styled.div`
  display: flex;
  animation: ${scrollX} 35s linear infinite;
`;

const ProjectCard = styled.div`
  position: relative;
  background: #141416;
  border: 1px solid #26262a;
  border-radius: 1.25rem;
  width: ${(props) => (props.$isGrid ? "100%" : "320px")};
  margin: ${(props) => (props.$isGrid ? "0" : "1rem")};
  padding: 1.1rem;
  text-align: left;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  /* Mouse Spotlight Radial Glow */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(
      380px circle at var(--mouse-x, -500px) var(--mouse-y, -500px),
      rgba(59, 130, 246, 0.16),
      transparent 75%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 1;
  }

  &:hover::before {
    opacity: 1;
  }

  &.animate-card {
    animation: ${dropIn} 0.6s ease-out forwards;
  }

  &:hover {
    transform: translateY(-4px) scale(1.015);
    box-shadow: 0 20px 35px -10px rgba(59, 130, 246, 0.25);
    border-color: #3b82f6;
    z-index: 10;
  }

  ${Array.from({ length: projects.length }).map(
    (_, i) => css`
      &.delay-${i} {
        animation-delay: ${0.4 + i * 0.15}s;
      }
    `
  )}
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 185px;
  overflow: hidden;
  border-radius: 0.85rem;
  background-color: #09090b;
  z-index: 2;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;

  ${ImageWrapper}:hover & {
    transform: scale(1.06);
  }
`;

const ProjectInfo = styled.div`
  position: relative;
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  z-index: 2;

  p {
    font-size: 0.85rem;
    color: #a1a1aa;
    line-height: 1.55;
    margin-top: 0.5rem;
  }
`;

const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.6rem;
`;

const Tag = styled.span`
  font-size: 0.68rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: rgba(37, 99, 235, 0.15);
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.3);
  padding: 0.15rem 0.45rem;
  border-radius: 0.35rem;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  h3 {
    font-size: 1.1rem;
    font-weight: 700;
    color: #f4f4f5;
  }

  .link-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border-radius: 9999px;
    background: #27272a;
    color: #a1a1aa;
    transition: all 0.2s ease;
    flex-shrink: 0;

    &:hover {
      background: #3b82f6;
      color: #ffffff;
      transform: translate(1px, -1px);
    }
  }
`;
