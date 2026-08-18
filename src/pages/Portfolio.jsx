import ProjectCard from "../components/ProjectCard";
import styles from "./Portfolio.module.css";

function Portfolio() {
  const projects = [
    {
      title: "Project Pacman",
      discipline: "IP (Introdução à Programação)",
      description: "Implementação do jogo Pacman desenvolvida como projeto da disciplina de IP.",
      objective: "Aplicar lógica de programação, estruturas de dados e controle de fluxo em um jogo funcional.",
      repoLink: "https://github.com/HugoJoseph-14/Project-Pacman.git",
    },
    {
      title: "Protótipo CAD",
      discipline: "CAD",
      description: "Protótipo de interface desenvolvido na disciplina de CAD, feito no Figma.",
      objective: "Projetar a experiência e interface de um sistema, aplicando conceitos de design e usabilidade.",
      prototypeLink:
        "https://www.figma.com/design/igCLSwB0BLeeBtzGJw6LJZ/prot%C3%B3tipo_CAD?node-id=0-1&p=f&t=s0ijzQmhWFGJiqjz-0",
    },
  ];

  return (
    <div className={styles.container}>
      <h1>Portfólio</h1>
      {projects.map((p) => (
        <ProjectCard key={p.title} {...p} />
      ))}
    </div>
  );
}

export default Portfolio;