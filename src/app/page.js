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
        Senior software engineer focused on applied AI systems, including large
        language model integrations, retrieval-augmented generation (RAG), and
        hybrid document search. Builds Python and Java services with AWS Bedrock,
        Spring AI, Model Context Protocol (MCP), and Amazon OpenSearch, alongside
        full-stack document platforms and cloud services.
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
