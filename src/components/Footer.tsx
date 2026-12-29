import { personalInfo } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="footer wrap">
      <p className="wordmark" aria-hidden="true">
        {personalInfo.name}
      </p>
      <div>
        <p>{personalInfo.title}, {personalInfo.location}</p>
        <a href={personalInfo.resumeViewUrl} target="_blank" rel="noopener noreferrer">
          View résumé
        </a>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
