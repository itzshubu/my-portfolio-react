import { MdLocationPin, MdEmail } from "react-icons/md";
import { FaIdCardAlt ,FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"
import { PROFILE_DATA } from "../util/data";
import profilepic from "../assets/profilepic.jpg";
import Resume from "../assets/MERN-intern-resume.pdf";

const Herosection = () => {
  const { name, tagline, jobTitle, yearsOfExperience, location, email, skills, github, linkedin, twitter } =
    PROFILE_DATA;
  const socials = [
    { href: github, label: "GitHub", Icon: FaGithub },
    { href: linkedin, label: "LinkedIn", Icon: FaLinkedin },
    { href: twitter, label: "X", Icon: FaXTwitter },
  ].filter(({ href }) => href);

  return (
    <div id="Home" className="bg-navy">
      <div className="max-w-screen-xl m-auto px-5 sm:px-10 py-12 md:py-16 grid items-center gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr]">
        <div data-aos="fade-up">
          <p className="text-xl text-slate-300">Hi, I&apos;m</p>
          <h1 className="text-5xl lg:text-7xl font-bold mt-1">{name}</h1>
          <p className="text-2xl lg:text-3xl font-semibold text-accent mt-3">{jobTitle}</p>
          <p className="mt-5 text-lg leading-relaxed text-slate-300 max-w-[52ch]">{tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#Contact" className="btn-primary">Contact me</a>
            <a href={Resume} download="Shubham-Resume.pdf" className="btn-outline">Get Resume</a>
          </div>
          <div className="mt-8 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="bg-blue-800/30 hover:bg-blue-800/60 transition-colors p-3 rounded-md text-xl">
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div data-aos="fade-up" className="card p-6 sm:p-8">
          <img
            src={profilepic}
            alt={name}
            className="w-40 h-40 rounded-full object-cover m-auto"
          />
          <ul className="mt-6 space-y-3 text-slate-200">
            <li className="flex items-center gap-3">
              <FaIdCardAlt className="shrink-0 text-accent" />
              {yearsOfExperience}
            </li>
            <li className="flex items-center gap-3">
              <MdLocationPin className="shrink-0 text-accent" />
              {location}
            </li>
            <li className="flex items-center gap-3">
              <MdEmail className="shrink-0 text-accent" />
              <a href={`mailto:${email}`} className="break-all hover:underline">{email}</a>
            </li>
          </ul>
          <div className="mt-6 pt-6 border-t border-blue-900 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span className="chip" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Herosection;
