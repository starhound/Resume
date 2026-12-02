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
        Senior backend and full-stack engineer building multi-tenant document
        platforms and cloud services with C#/.NET, Java, and TypeScript. Experienced
        in document authoring systems, SQL Server and Entity Framework architecture,
        Azure modernization, and distributed services, with additional work in
        applied AI integrations and technical leadership.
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
