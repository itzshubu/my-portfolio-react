import { useState } from 'react'
import {Projects} from "../../util/data"
import Projectcard from './Projectcard/projectcard'

const INITIAL_COUNT = 6

const MyProjects = () => {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? Projects : Projects.slice(0, INITIAL_COUNT)

  return (
    <section id='Projects' className='section'>
      <h2 className="section-title">Projects</h2>
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {visible.map((item) => (
          <Projectcard
            key={item.title}
            title={item.title}
            description={item.description}
            GithubLink={item.GithubLink}
            LiveServerLink={item.LiveServerLink}
          />
        ))}
      </div>
      {Projects.length > INITIAL_COUNT && (
        <div className='mt-8 text-center'>
          <button type="button" aria-expanded={showAll} onClick={() => setShowAll(!showAll)} className='btn-outline'>
            {showAll ? "Show fewer projects" : `Show all ${Projects.length} projects`}
          </button>
        </div>
      )}
    </section>
  )
}

export default MyProjects
