import WorkExperience from "../components/WorkExperience";
import ProgrammingLanguages from "../components/ProgrammingLanguages";
import DatabaseSystems from "../components/DatabaseSystems";
import Frameworks from "../components/Frameworks";
import Education from "../components/Education";
import ContactCard from "../components/ContactCard";

export default function Home() {
  return (
    <main id="page-wrap">
      <ContactCard />
      <p className="professional-summary">
        Senior software engineer focused on platform engineering, cloud services,
        and containerized delivery. Leads development and infrastructure for the
        Lost Souls volunteer project, operating a multi-node Kubernetes platform
        with Helm, role-based access control (RBAC), and observability. Experience
        includes Docker, CI/CD, Azure modernization, and AWS services.
      </p>
      <WorkExperience />
      <section className="resume-section skills-section" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Technical Skills</h2>
        <div className="skills-list">
          <ProgrammingLanguages />
          <Frameworks />
          <DatabaseSystems />
        </div>
      </section>
      <Education />
    </main>
  );
}
