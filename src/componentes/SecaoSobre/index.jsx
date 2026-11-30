import Image from "next/image";
import imagem1 from "../../../public/loja.png";
import imagem2 from "../../../public/atendimento.png";
import estilos from "@/componentes/SecaoSobre/SecaoSobre.module.css";

export default function SecaoSobre() {
  return (
    <section className={estilos.container_sobre}>
      <div className={estilos.container_text}>
        <h3>QUEM SOMOS NÓS?</h3>
        <p>
          Fundada em 2001, em Nova Iguaçu - Rio de Janeiro, a Óticas vida
          iniciou suas atividades focada no atendimento ao público de renda mais
          baixa, sempre com o objetivo de proporcionar ao cliente bom
          atendimento, qualidade e preço baixo.{" "}
        </p>
      </div>

      <div className={estilos.container_mosaico}>
        <div className={estilos.container_mosaico_celula}>
            <Image src={imagem1} alt="Imagem da Loja"  className={estilos.imagem}/>
        </div>
        <div className={estilos.container_mosaico_celula_text}>
          
          <h4>Nossas Filiais</h4>
          <p>Hoje temos mais de 20 filiais pelo Brasil e na América</p>
        </div>
        <div className={estilos.container_mosaico_celula_text}>
          <h4>Atendimento flexível</h4>
          <p>Nossa equipe possui é treinada para te atender</p>
          
        </div>
        <div className={estilos.container_mosaico_celula}>
            <Image src={imagem2} alt="Imagem do atendimento"  className={estilos.imagem}/>
        </div>
      </div>
    </section>
  );
}
