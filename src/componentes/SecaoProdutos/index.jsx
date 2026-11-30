import Image from "next/image";
import produto1 from "../../../public/oculos01.png";
import produto2 from "../../../public/oculos02.png";
import produto3 from "../../../public/oculos03.png";
import produto4 from "../../../public/oculos04.png";
import estilos from "@/componentes/SecaoProdutos/SecaoProdutos.module.css";

export default function SecaoProdutos() {
  return (
    <div className={estilos.container}>
      <div className={estilos.content_text}>
        <h3>Nossos Produtos</h3>
        <p>
          Trabalhamos com óculos de grau, óculos de sol, lentes transition nos
          modelos masculino, feminino e infantil.
        </p>
        <p>
          Todos os nossos preços são acessíveis e contam com a melhor qualidade
          do mercado.
        </p>
      </div>

      <div className={estilos.container_produtos}>
        <div className={estilos.card}>
          <h4>Óculos de grau</h4>
          <Image
            className={estilos.imagem}
            src={produto1}
            alt="Oculos de grau"
          />
          <p>R$ 500,00</p>
        </div>
        <div className={estilos.card}>
          <h4>Óculos transition</h4>
          <Image
            className={estilos.imagem}
            src={produto2}
            alt="Óculos transition"
          />
          <p>R$ 750,00</p>
        </div>
        <div className={estilos.card}>
          <h4>Óculos de sol</h4>
          <Image
            className={estilos.imagem}
            src={produto3}
            alt="Óculos de sol"
          />
          <p>R$ 700,00</p>
        </div>
        <div className={estilos.card}>
          <h4>Óculos infantil</h4>
          <Image
            className={estilos.imagem}
            src={produto4}
            alt="Óculos infantil"
          />
          <p>R$ 500,00</p>
        </div>
      </div>
      <div className={estilos.content_text}>
        <h3>Todos os nossos produtos incluem:</h3>
        <ul>
          <li>Garantia de 1 ano</li>
          <li>Manutenção preventiva</li>
          <li>Descontos especiais na compra da segunda unidade</li>
          <li>Flexibilidade de pagamento</li>
        </ul>
      </div>
    </div>
  );
}
