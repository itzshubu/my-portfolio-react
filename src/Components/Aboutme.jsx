import { ABOUT_ME_DATA } from "../util/data";
import Aboutmephoto from "../assets/aboutpic.webp";

const Aboutme = () => {
  return (
    <section id="Aboutme" className="section">
      <h2 className="section-title">About me</h2>
      <div className="grid items-center gap-8 md:gap-12 md:grid-cols-[320px_1fr]">
        <img
          src={Aboutmephoto}
          alt="Shubham standing in a busy town square"
          className="w-full aspect-square md:aspect-[4/5] object-cover rounded-lg"
        />
        <div data-aos="fade-up" className="space-y-5 text-lg leading-relaxed text-slate-300 max-w-[65ch]">
          <p>{ABOUT_ME_DATA.introduction + ABOUT_ME_DATA.background}</p>
          <p>{ABOUT_ME_DATA.interests + ABOUT_ME_DATA.careerGoals}</p>
        </div>
      </div>
    </section>
  );
};

export default Aboutme;
