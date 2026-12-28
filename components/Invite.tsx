import CopyEmail from "@/components/CopyEmail";
import GoButton from "@/components/GoButton";
import { SITE } from "@/lib/site";

/** What a visitor can bring him. Every reason has its proof beside it: a claim alone is wallpaper. */
const REASONS = [
  {
    name: "I start with the person",
    why: "I ask how people think before I ask which model to use. Psychology pulled me into AI, theatre trained me to watch people, and three years behind a packed bar in the heart of tourist London taught me to read a room.",
  },
  {
    name: "I build it to fit",
    why: "The product is made around your team, your data and your way of working. At RVS Consensus+ that saved 5+ hours a day in the reporting periods.",
  },
  {
    name: "I carry it all the way",
    why: "Research, product, interface, code and testing. One person holds all of it, so less gets lost between the idea and the thing your people use.",
  },
];

/** The last words of the one minute and of the five: an invitation, not a summary. In five the contact goes on from here. */
export default function Invite() {
  return (
    <section className="invite" aria-labelledby="invite-heading">
      <h2 id="invite-heading">Bring me an AI problem with people in it.</h2>
      <p className="invite-open">I’m open to consulting, alongside Edudojo.</p>
      <ul>
        {REASONS.map(({ name, why }) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{why}</p>
          </li>
        ))}
      </ul>
      <div className="invite-end short">
        <div>
          <p className="invite-ask">Tell me the problem in two lines, and I’ll tell you honestly if I can help.</p>
          <CopyEmail />
        </div>
        <p className="invite-links">
          <a href={"mailto:" + SITE.email}>Write to me</a>
          <GoButton to="five">Got five? Read all of it</GoButton>
        </p>
      </div>
    </section>
  );
}
