import { IoMdMail } from "react-icons/io";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { MdOutlineWeb } from "react-icons/md";
import {PROFILE_DATA} from "../util/data"

const Contect = () => {
  const { email, phone, website } = PROFILE_DATA;
  const details = [
    { text: email, href: `mailto:${email}`, Icon: IoMdMail },
    { text: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}`, Icon: IoPhonePortraitOutline },
    { text: website, href: website, Icon: MdOutlineWeb },
  ].filter(({ text }) => text);

  return (
    <section id="Contact" className="section">
      <h2 className="section-title">Contact me</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          {details.map(({ text, href, Icon }) => (
            <a key={text} href={href} className="card p-5 flex items-center gap-4 hover:border-accent transition-colors">
              <Icon className="shrink-0 text-2xl text-accent" />
              <span className="break-all">{text}</span>
            </a>
          ))}
        </div>
        <form action={`https://formsubmit.co/${email}`} method="POST" className="space-y-5">
          <label className="block">
            Name
            <input type="text" name="name" autoComplete="name" required className="field" />
          </label>
          <label className="block">
            Email
            <input type="email" name="email" autoComplete="email" required className="field" />
          </label>
          <label className="block">
            Message
            <textarea name="message" rows="5" required className="field"></textarea>
          </label>
          <button type="submit" className="btn-primary w-full">Send message</button>
        </form>
      </div>
    </section>
  );
};

export default Contect;
