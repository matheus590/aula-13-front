import styles from './Sobre.module.css';

function Sobre() {
  return (
    <section className={styles.container}>
      <h1>Sobre Nós</h1>
      <p className={styles.descricao}>
        Somos uma loja especializada em equipamentos de última geração para entusiastas de tecnologia .
      </p>
      
      <div className={styles.mvvGrid}>
        <div className={styles.item}>
          <h3>🚀 Missão</h3>
          <p>Levar o máximo desempenho ao seu setup, oferecendo PCs e componentes de alta performance para quem vive o mundo gamer. Nosso objetivo é garantir potência, velocidade e experiência imersiva para você jogar sem limites.</p>
        </div>
        <div className={styles.item}>
          <h3>👁️ Visão</h3>
          <p>Ser referência no mundo gamer, entregando setups de alta performance e a melhor experiência para cada jogador.</p>
        </div>
        <div className={styles.item}>
          <h3>💎 Valores</h3>
          <p>Performance, inovação, transparência e paixão pelo universo gamer.</p>
        </div>
      </div>
    </section>
  );
}
export default Sobre;
