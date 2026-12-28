/** Loudness of the 13 bars that Odicto shows while it listens. */
const VOICE = [3, 5, 9, 14, 8, 17, 20, 13, 18, 10, 14, 6, 3];

/**
 * The two products in use, drawn in the inks of this page. Nothing here is made up: the exchange is a real one from
 * the Edudojo beta, shortened as on edudojo.ai, and the mail and the pill are those of Odicto's demo film.
 */
export default function Shown() {
  return (
    <section className="shown" aria-labelledby="shown-heading">
      <h2 id="shown-heading">Two of my tools, in use</h2>
      <div className="shown-pair">
        <figure>
          <div className="shot" role="img" aria-label="Edudojo’s coach. A student asks which sentence in a conclusion goes too far. The coach names it, and asks a question back.">
            <div className="window chat">
              <p className="window-top"><b>Coach</b> Critical Thinking 101</p>
              <p className="student">Which sentence in my conclusion goes too far?</p>
              <p className="coach">
                The last one. It assumes a ban is the only responsible choice.{" "}
                <b>How could you compare schools with different phone policies?</b>
              </p>
            </div>
          </div>
          <figcaption><b>Edudojo</b> names the weak spot, then asks. The thinking stays with the student. A real exchange from the beta, shortened.</figcaption>
        </figure>
        <figure>
          <div className="shot" role="img" aria-label="Odicto over an open mail. It listens, and shows the words as they are spoken.">
            <div className="window mail">
              <p className="window-top"><b>Mail</b></p>
              <p className="field"><span>To</span> Sam</p>
              <p className="field"><span>Subject</span> Slides</p>
              <i className="caret" />
            </div>
            <div className="pill">
              <p>
                <svg viewBox="0 0 50 20" width="50" height="20">
                  {VOICE.map((tall, bar) => <rect key={bar} x={bar * 4} y={10 - tall / 2} width="2" height={tall} rx="1" />)}
                </svg>
                Listening <span>Live</span>
              </p>
              <p>Hi Sam, the slides are ready. I’ll send them tonight.</p>
            </div>
          </div>
          <figcaption><b>Odicto</b> types what you say, in any app. Free and open source.</figcaption>
        </figure>
      </div>
    </section>
  );
}
