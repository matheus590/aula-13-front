import styles from './Produtos.module.css'; // 1. Corrigido o erro de digitação "mport"

import imgFone from '../../img/headset.jpg';
import imgTeclado from '../../img/tecladomecanico.webp';
import imgMonitor from '../../img/monitor.webp';
import imgMouse from '../../img/mouse.png';

function Produtos() {
  // 2. Adicionada a propriedade "imagem" associando as importações aos produtos corretos
  const listaProdutos = [
    { id: 1, nome: "Mouse Gamer", desc: "Mouse ergonômico para jogadores.", imagem: imgMouse },
    { id: 2, nome: "Teclado Mecânico", desc: "Teclado com switches mecânicos para melhor desempenho.", imagem: imgTeclado },
    { id: 3, nome: "Monitor Curvo", desc: "Monitor com tela curva para imersão total.", imagem: imgMonitor },
    { id: 4, nome: "Headset Gamer", desc: "Headset com som surround para comunicação clara.", imagem: imgFone },
    { id: 5, nome: "Notebook", desc: "Notebook com alto desempenho para uso profissional.", imagem: imgNotebook },
    { id:6 , nome}
  ];

  return (
    <section className={styles.container}>
      <h1 className={styles.titulo}>Nossos Produtos</h1>
      
      <div className={styles.lista}>
        {listaProdutos.map(p => (
          <div key={p.id} className={styles.produtoCard}>
            {/* 4. A tag de imagem é adicionada aqui, chamando p.imagem */}
            <img 
              src={p.imagem} 
              alt={`Foto de ${p.nome}`} 
              className={styles.imagemProduto} /* Você pode criar essa classe no seu CSS para ajustar o tamanho */
            />
            <h3>{p.nome}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Produtos;