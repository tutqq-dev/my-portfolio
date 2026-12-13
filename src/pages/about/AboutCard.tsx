import { ImPointRight } from "react-icons/im";
import { site } from "../../config/site";

const ACTIVITIES = ["Reading books", "Learning new skills", "Travelling"];

/** Biography card: introduction, activity list, and quote (Annex B section 4.1). */
export function AboutCard() {
  return (
    <div className="card about-card">
      <div className="card-body">
        <blockquote className="blockquote mb-0">
          <p className="about-bio">
            Hi Everyone, I am{" "}
            <span className="purple">{site.owner.displayName}</span> from{" "}
            <span className="purple">Ho Chi Minh city, Vietnam</span>
            <br />I am a <span className="purple">
              backend engineer
            </span> at <span className="purple">OCB Bank</span>, with 6+ years
            of Java microservices for digital banking.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul className="about-activities">
            {ACTIVITIES.map((activity) => (
              <li key={activity} className="about-activity">
                <ImPointRight aria-hidden="true" focusable="false" /> {activity}
              </li>
            ))}
          </ul>
          <p className="about-quote">"Knowing is not enough, we must apply."</p>
          <footer className="blockquote-footer about-quote-author">
            Leonardo da Vinci
          </footer>
        </blockquote>
      </div>
    </div>
  );
}
