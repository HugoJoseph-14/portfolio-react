import styles from "./Home.module.css";

function Home() {
  return (
    <div className={styles.container}>
      <h1>Hugo José Bento da Cunha</h1>
      <p className={styles.subtitle}>Graduando em Sistemas de Informação — 2º período (CIn/UFPE)</p>
      <p>
        Estudante de Sistemas de Informação na UFPE, no início da graduação,
        buscando aprender e evoluir a cada projeto.
      </p>
      <p>
        <strong>Interesses:</strong> Back-end e Segurança de Dados
      </p>
      <div className={styles.contact}>
        <h3>Contato</h3>
        <p>Email: hjbc@cin.ufpe.br</p>
        <p>
          GitHub:{" "}
          <a href="https://github.com/HugoJoseph-14" target="_blank" rel="noreferrer">
            HugoJoseph-14
          </a>
        </p>
      </div>
    </div>
  );
}

export default Home;