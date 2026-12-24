import { Work_Experience } from "../util/data";

const Experience = () => {
  return (
    <section id="Experience" className="section">
      <h2 className="section-title">Experience</h2>
      <div className="flex flex-col gap-6">
        {Work_Experience.map((job) => (
          <div
            key={job.id}
            data-aos="fade-up"
            className="card p-6 sm:p-8 grid gap-5 md:grid-cols-[260px_1fr] md:gap-10"
          >
            <div>
              <h3 className="text-xl font-bold">{job.position}</h3>
              <p className="text-slate-300 mt-1">{job.company}</p>
              <p className="text-accent mt-1">{job.duration}</p>
            </div>
            <div>
              <ul className="list-disc pl-5 space-y-2 text-slate-300 marker:text-accent">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-5">
                {job.tags.map((tag) => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
