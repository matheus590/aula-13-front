import styles from './Extra.module.css';

function Extra() {
  return (
    <section className={styles.equipe}>
      <h1>Nossa Equipe</h1>
      <div className={styles.membros}>
        <div className={styles.membro}>
          <div className={styles.fotoPlaceholder}>👤</div>
          <h4> Thiago Gabriel Todão Moraes </h4>
          <p> Desenvolvedor</p>
        </div>
        <div className={styles.membro}>
          <div className={styles.fotoPlaceholder}>👤</div>
          <h4> Matheus Henrique Kray Silva</h4>
          <p> Desenvolvedor de React</p>
        </div>
      </div>
    </section>
  );
}
export default Extra;
