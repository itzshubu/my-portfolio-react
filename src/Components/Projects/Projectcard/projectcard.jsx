/* eslint-disable react/prop-types */
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const Projectcard = ({ title, description, GithubLink, LiveServerLink }) => {
  return (
    <article className='card p-6 flex flex-col hover:border-accent transition-colors'>
      <h3 className='text-xl font-bold'>{title}</h3>
      <p className='mt-3 mb-6 text-slate-300'>{description}</p>
      <div className='mt-auto flex gap-6 font-semibold'>
        {GithubLink && (
          <a href={GithubLink} target='_blank' rel='noreferrer' aria-label={`${title} on GitHub`} className='inline-flex items-center gap-2 py-1 hover:text-accent transition-colors'>
            <FaGithub /> GitHub
          </a>
        )}
        {LiveServerLink && (
          <a href={LiveServerLink} target='_blank' rel='noreferrer' aria-label={`${title} live site`} className='inline-flex items-center gap-2 py-1 text-accent hover:text-white transition-colors'>
            <FiExternalLink /> Live site
          </a>
        )}
      </div>
    </article>
  )
}

export default Projectcard
