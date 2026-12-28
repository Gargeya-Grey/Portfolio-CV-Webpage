import GoButton from "@/components/GoButton";
import { SITE } from "@/lib/site";

/** What a visitor can bring him. Every reason has its proof beside it: a claim alone is wallpaper. */
const REASONS = [
  {
    name: "I start with the person",
    why: "Psychology is what pulled me into AI. Theatre trained me to watch people, and three years behind a London bar taught me to read a room. So I ask how somebody thinks before I ask which model to use.",
  },
  {
    name: "I build it to fit",
    why: "Your team, your data, your way of working: the product is made around them, and never from a template. At RVS Consensus+ that saved 5+ hours a day in the reporting periods.",
  },
  {
    name: "I carry it all the way",
    why: "Research, product, interface, code and testing. One person holds all of it, so less gets lost between the idea and the thing your people use.",
  },
];

/** The last words of the one minute and of the five: an invitation, not a summary. */
export default function Invite() {
  return (
    <section className="invite" aria-labelledby="invite-heading">
      <h2 id="invite-heading">Bring me a problem with people in it.</h2>
      <p className="invite-open">I’m open to consulting, alongside Edudojo.</p>
      <ul>
        {REASONS.map(({ name, why }) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{why}</p>
          </li>
        ))}
      </ul>
      <div className="invite-end">
        <p>Tell me the problem in two lines, and I’ll tell you honestly if I can help.</p>
        <p className="invite-links">
          <a href={"mailto:" + SITE.email}>Write to me</a>
          <span className="short"><GoButton to="five">Got five? Read all of it</GoButton></span>
        </p>
      </div>
    </section>
  );
}
