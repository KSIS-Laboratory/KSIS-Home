import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Orbit,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';

export const dynamic = 'force-static';

// Add future projects to this list; the page will create another project row.
const ongoingProjects = [
  {
    number: 'P01',
    status: 'Funding proposal · NRCT',
    title:
      'Parallel Construction of Oriented-Bounding-Box-Aware Bounding Volume Hierarchies on GPUs',
    description:
      'A proposed research project on parallel GPU methods for constructing spatial hierarchies that account for oriented bounding boxes.',
    tags: ['GPU computing', 'BVH construction', 'Spatial data structures'],
    externalLink: {
      label: 'NRCT',
      href: 'https://www.nrct.go.th/',
    },
  },
  {
    number: 'P02',
    status: 'Active · KU GenAI',
    title: 'Data Analytics & Visualization for KU GenAI',
    description:
      'Analytics and visualization work for Kasetsart University’s generative AI platform, focused on revealing patterns and understanding the knowledge that underlies its data.',
    tags: ['Generative AI', 'Data analytics', 'Visualization'],
    externalLink: {
      label: 'KU GenAI',
      href: 'https://genai.ku.ac.th/',
    },
  },
  {
    number: 'P03',
    status: 'Ongoing · Knowledge systems',
    title: 'Knowledge Graphs & Representation',
    description:
      'Representing connected entities, concepts, and relationships so that knowledge can be organized, explored, and used by intelligent systems.',
    tags: ['Knowledge graphs', 'Representation learning', 'Knowledge discovery'],
    externalLink: null,
  },
  {
    number: 'P04',
    status: 'Ongoing · Funded research',
    title: 'Machine Learning Detection of Gunshot Residue Particles',
    description:
      'Machine learning methods for detecting and classifying gunshot residue particles, funded by Chedi-iTech and the Forensic Institute.',
    tags: ['Forensic science', 'Machine learning', 'Particle detection'],
    externalLink: null,
  },
];

// Add another object here whenever a new member profile is ready.
const teamMembers = [
  {
    initials: 'TT',
    name: 'Dr. Tanaboon Tongbuasirilai',
    role: 'Principal Investigator',
    affiliation: 'Department of Computer Science · Kasetsart University',
    location: 'Bangkok, Thailand',
    bio: 'Computer graphics researcher working across reflectance modeling, BRDF acquisition, sparse representations, and radiance fields for novel-view synthesis.',
    interests: [
      'Reflectance modeling',
      'BRDF acquisition',
      'Sparse representation',
      'Radiance fields',
    ],
    links: [
      {
        label: 'ORCID',
        href: 'https://orcid.org/0000-0002-3239-8581',
      },
      {
        label: 'Google Scholar',
        href: 'https://scholar.google.com/citations?hl=en&user=nc8da6IAAAAJ',
      },
      {
        label: 'Faculty page',
        href: 'https://cs.sci.ku.ac.th/personal/faculty/tanaboon-tongbuasirilai',
      },
    ],
  },
];

const publications = [
  {
    year: '2024',
    venue: 'IEEE TVCG',
    title: 'FROST-BRDF: A Fast and Robust Optimal Sampling Technique for BRDF Acquisition',
    authors:
      'E. Miandji, T. Tongbuasirilai, S. Hajisharif, B. Kavoosighafi, and J. Unger',
    href: 'https://doi.org/10.1109/TVCG.2024.3355200',
  },
  {
    year: '2022',
    venue: 'ACM TOG',
    title: 'A Sparse Non-parametric BRDF Model',
    authors: 'T. Tongbuasirilai, J. Unger, C. Guillemot, and E. Miandji',
    href: 'https://doi.org/10.1145/3533427',
  },
  {
    year: '2020',
    venue: 'The Visual Computer',
    title: 'Compact and intuitive data-driven BRDF models',
    authors: 'T. Tongbuasirilai, J. Unger, J. Kronander, and M. Kurt',
    href: 'https://doi.org/10.1007/s00371-019-01664-z',
  },
  {
    year: '2017',
    venue: 'ICCV Workshops',
    title: 'Efficient BRDF Sampling Using Projected Deviation Vector Parameterization',
    authors: 'T. Tongbuasirilai, J. Unger, and M. Kurt',
    href: 'https://doi.org/10.1109/ICCVW.2017.26',
  },
];

const profileLinks = [
  {
    label: 'ORCID',
    value: '0000-0002-3239-8581',
    href: 'https://orcid.org/0000-0002-3239-8581',
  },
  {
    label: 'Google Scholar',
    value: 'View research profile',
    href: 'https://scholar.google.com/citations?hl=en&user=nc8da6IAAAAJ',
  },
  {
    label: 'Faculty page',
    value: 'Computer Science, KU',
    href: 'https://cs.sci.ku.ac.th/personal/faculty/tanaboon-tongbuasirilai',
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a
          className="wordmark"
          href="#top"
          aria-label="KU Spatial Intelligence Systems Laboratory home"
        >
          <span className="wordmark-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            KSIS <em>LAB</em>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#people">People</a>
          <a href="#projects">Projects</a>
          <a href="#publications">Publications</a>
          <a href="#teaching">Teaching</a>
        </nav>
        <a className="header-contact" href="mailto:tanaboon.to@ku.th">
          Contact <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">
          <span className="status-dot" />
          KU Spatial Intelligence Systems Laboratory
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              Light, materials,
              <span>and spatial intelligence.</span>
            </h1>
            <p>
              KSIS Lab explores how intelligent systems perceive, reconstruct, and
              render space—connecting computer graphics, computational imaging, and
              machine learning.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                Explore ongoing work <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a className="text-link" href="#people">
                Meet the team
              </a>
            </div>
          </div>

          <div className="research-object" aria-hidden="true">
            <div className="object-frame">
              <span className="axis axis-x" />
              <span className="axis axis-y" />
              <span className="orbit orbit-one" />
              <span className="orbit orbit-two" />
              <span className="core" />
              <span className="sample sample-one" />
              <span className="sample sample-two" />
              <span className="sample sample-three" />
              <span className="object-label label-input">observe / ωᵢ</span>
              <span className="object-label label-output">reconstruct / ωᵣ</span>
              <span className="object-label label-model">understand / fᵣ</span>
            </div>
          </div>
        </div>
        <div className="hero-meta">
          <span>Led by Dr. Tanaboon Tongbuasirilai</span>
          <span>Department of Computer Science</span>
          <span>Kasetsart University · Bangkok</span>
        </div>
      </section>

      <section className="section people-section" id="people">
        <div className="section-heading people-heading">
          <p className="eyebrow section-eyebrow">People</p>
          <h2>People behind the systems.</h2>
          <p>
            A growing team exploring spatial intelligence through graphics, vision,
            and learning.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <article className="profile-card" key={member.name}>
              <div className="profile-visual" aria-hidden="true">
                <span className="profile-index">01 / PI</span>
                <span className="profile-orbit profile-orbit-one" />
                <span className="profile-orbit profile-orbit-two" />
                <span className="profile-initials">{member.initials}</span>
              </div>
              <div className="profile-copy">
                <div className="profile-role">
                  <Users size={16} aria-hidden="true" />
                  {member.role}
                </div>
                <h3>{member.name}</h3>
                <p className="profile-affiliation">{member.affiliation}</p>
                <p className="profile-location">
                  <MapPin size={14} aria-hidden="true" />
                  {member.location}
                </p>
                <p className="profile-bio">{member.bio}</p>
                <div className="profile-interests" aria-label="Research interests">
                  {member.interests.map((interest) => (
                    <span key={interest}>{interest}</span>
                  ))}
                </div>
                <div className="profile-actions">
                  {member.links.map((link) => (
                    <a
                      href={link.href}
                      key={link.label}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ))}
                  <a href="mailto:tanaboon.to@ku.th">
                    Email <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}

          <article className="team-placeholder">
            <div className="placeholder-icon" aria-hidden="true">
              <Plus size={25} />
            </div>
            <p className="eyebrow">Team roster</p>
            <h3>More profiles can grow with the lab.</h3>
            <p>
              Student, research-assistant, and collaborator profiles are ready to be
              added here when names, roles, and photos are available.
            </p>
          </article>
        </div>
      </section>

      <section className="section research-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow section-eyebrow">Ongoing projects</p>
          <h2>Current directions in spatial intelligence.</h2>
          <p>
            These project cards are designed as a growing record—new work can be
            added without changing the page structure.
          </p>
        </div>
        <div className="research-list">
          {ongoingProjects.map((project) => (
            <article className="research-card" key={project.number}>
              <div className="research-number">{project.number}</div>
              <div>
                <div className="project-status">
                  <span />
                  {project.status}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="tag-list" aria-label={`${project.title} topics`}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {project.externalLink ? (
                <a
                  className="project-source"
                  href={project.externalLink.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.externalLink.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <Orbit size={24} strokeWidth={1.4} aria-hidden="true" />
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section publications-section" id="publications">
        <div className="section-heading publications-heading">
          <div>
            <p className="eyebrow section-eyebrow">Selected publications</p>
            <h2>Ideas in print.</h2>
          </div>
          <div className="profile-links">
            {profileLinks.map((profile) => (
              <a
                href={profile.href}
                key={profile.label}
                target="_blank"
                rel="noreferrer"
              >
                <span>{profile.label}</span>
                {profile.value}
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="publication-list">
          {publications.map((publication) => (
            <a
              className="publication-row"
              href={publication.href}
              key={publication.title}
              target="_blank"
              rel="noreferrer"
            >
              <div className="publication-year">{publication.year}</div>
              <div className="publication-copy">
                <span>{publication.venue}</span>
                <h3>{publication.title}</h3>
                <p>{publication.authors}</p>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="publication-note">
          For the complete and most current record, visit the linked ORCID and
          Google Scholar profiles.
        </p>
      </section>

      <section className="section teaching-section" id="teaching">
        <div className="section-heading teaching-heading">
          <p className="eyebrow section-eyebrow">Teaching</p>
          <h2>From first ray to final image.</h2>
          <p>
            Course materials connect rendering theory with practical, visual
            experimentation.
          </p>
        </div>
        <a
          className="course-card"
          href="https://ksis-laboratory.github.io/Home-01418283-Raytracing/#home"
          target="_blank"
          rel="noreferrer"
        >
          <div className="course-visual" aria-hidden="true">
            <span className="ray ray-one" />
            <span className="ray ray-two" />
            <span className="ray ray-three" />
            <span className="ray ray-four" />
            <span className="ray-origin" />
            <span className="ray-plane" />
          </div>
          <div className="course-copy">
            <div className="course-label">
              <GraduationCap size={17} aria-hidden="true" />
              Course 01418283
            </div>
            <h3>Ray Tracing</h3>
            <p>
              An online learning space for the foundations of rays, reflection,
              shading, and image synthesis.
            </p>
            <span className="course-link">
              Open course page <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
        </a>
        <div className="teaching-note">
          <BookOpen size={18} aria-hidden="true" />
          Additional course pages can be added here as they are published.
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">Collaborate</p>
          <h2>Let&apos;s understand space together.</h2>
        </div>
        <p>
          We welcome conversations around spatial intelligence, computer graphics,
          material capture, neural rendering, research collaboration, and student
          projects.
        </p>
        <a className="contact-button" href="mailto:tanaboon.to@ku.th">
          <Mail size={18} aria-hidden="true" />
          tanaboon.to@ku.th
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>

      <footer>
        <a className="wordmark footer-wordmark" href="#top">
          <Sparkles size={18} aria-hidden="true" />
          KU Spatial Intelligence Systems Laboratory
        </a>
        <p>Computer graphics and spatial intelligence at Kasetsart University.</p>
        <p>Bangkok · Thailand</p>
      </footer>
    </main>
  );
}
