import { Work_Experience } from "../util/data";

const Experience = () => {
  return (
    <section id="Experience" className="p-5 sm:p-10 max-w-screen-xl m-auto">
      <h2 className="py-5 text-5xl font-bold text-[#0f9df8] text-center">
        Experience
      </h2>
      <div className="my-7 flex flex-col gap-8">
        {Work_Experience.map((job) => (
          <div
            key={job.id}
            data-aos="fade-up"
            className="p-6 rounded-md border border-blue-800 bg-gradient-to-br from-blue-950 to-slate-900"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <h3 className="text-2xl font-bold">{job.position}</h3>
              <p className="text-[#67e8f9]">{job.duration}</p>
            </div>
            <p className="text-slate-400">{job.company}</p>
            <ul className="list-disc pl-5 my-4 space-y-2">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span key={tag} className="bg-blue-800/30 px-3 py-1 rounded text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
