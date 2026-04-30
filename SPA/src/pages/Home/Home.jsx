import Card from '../../components/Card/Card';
import styles from './Home.module.css';

function Home() {
  const destaques = [
    { id: 1, t: "Características", d: "Potência, Velocidade e Inovação." },
    { id: 2, t: "Preço", d: "Custo Beneficio, que cabem no seu bolso." },
    { id: 3, t: "Suporte", d: "Atendimento 24 horas por dia." }
  ];

  return (
    <section className={styles.homeContainer}>
      <h1>Bem-vindo à Level Up PCs</h1>
      <p>Do setup dos sonhos à performance extrema.</p>
      <div className={styles.grid}>
        {destaques.map(item => (
          <Card key={item.id} titulo={item.t} descricao={item.d} />
        ))}
      </div>
    </section>
  );
}
export default Home;