import styles from "./About.module.css";

function About() {
  return (
    <div className={styles.container}>
      <h1>Sobre mim</h1>
      <section>
        <h3>Trajetória acadêmica</h3>
        <p>
          Iniciei o curso de Sistemas de Informação na UFPE buscando unir
          lógica, tecnologia e resolução de problemas do dia a dia.
        </p>
      </section>
      <section>
        <h3>Interesses em tecnologia</h3>
        <p>Back-end, segurança de dados e boas práticas de desenvolvimento.</p>
      </section>
      <section>
        <h3>Habilidades técnicas</h3>
        <p>React, Python, Git/GitHub.</p>
      </section>
      <section>
        <h3>Objetivos profissionais</h3>
        <p>Atuar como desenvolvedor back-end com foco em segurança de sistemas.</p>
      </section>
    </div>
  );
}

export default About;