import styles from "./ProjectCard.module.css";

function ProjectCard({ title, description, objective, discipline, repoLink, prototypeLink }) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <p className={styles.discipline}>{discipline}</p>
      <p>{description}</p>
      <p>
        <strong>Objetivo:</strong> {objective}
      </p>
      <div className={styles.links}>
        {repoLink && (
          <a href={repoLink} target="_blank" rel="noreferrer">
            Repositório
          </a>
        )}
        {prototypeLink && (
          <a href={prototypeLink} target="_blank" rel="noreferrer">
            Protótipo
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;