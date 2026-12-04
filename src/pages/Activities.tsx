import { SectionWrapper } from "@/components/SectionWrapper";
import {
  reviewingActivities,
  conferenceParticipations,
  otherActivities,
} from "@/data/activities";

const Activities = () => {
  return (
    <div className="page">
      <div className="container">
        <SectionWrapper className="page-head">
          <h1>Activities</h1>
          <p className="lead">Academic service, conference participation, and professional memberships.</p>
        </SectionWrapper>

        {/* Conferences and reviewing, one record of academic service */}
        <SectionWrapper className="block">
          <h2>Conferences and reviewing</h2>
          <ul className="rows">
            {reviewingActivities.map((activity) => (
              <li key={activity.id}>
                <article className="row">
                  <p className="row__when">{activity.years.join(", ")}</p>
                  <div className="row__main">
                    <h3 className="row__big">{activity.shortName ?? activity.venue}</h3>
                    <p>{activity.venue}</p>
                  </div>
                  <div className="row__side">
                    <span className="row__role">{activity.role}</span>
                  </div>
                </article>
              </li>
            ))}
            {conferenceParticipations.map((conf) => (
              <li key={conf.id}>
                <article className="row">
                  <p className="row__when">{conf.year}</p>
                  <div className="row__main">
                    <h3 className="row__big">{conf.shortName ?? conf.name}</h3>
                    {conf.shortName && <p>{conf.name}</p>}
                  </div>
                  <div className="row__side">
                    <span className="row__role">{conf.role}</span>
                    {conf.location && <span>{conf.location}</span>}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </SectionWrapper>


        {otherActivities.length > 0 && (
          <SectionWrapper className="block">
            <h2>Memberships &amp; service</h2>
            <ul className="rows">
              {otherActivities.map((activity) => (
                <li key={activity.id}>
                  <article className="row">
                    <p className="row__when">{activity.years}</p>
                    <div className="row__main">
                      <h3>
                        {activity.title}, {activity.organization}
                      </h3>
                      <p>{activity.description}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </SectionWrapper>
        )}
      </div>
    </div>
  );
};

export default Activities;
