import Image from "next/image";
import PlanoDeFundo from "../../../public/capa.png";
import estilos from "@/componentes/SecaoCapa/SecaoCapa.module.css";

export default function Capa() {
  return (
    <section className={estilos.container}>
      <div className={estilos.content}>
        <div className={estilos.container_texto}>
          <p>Preços baixos em</p>
          <h1>Óculos de Grau e de Sol</h1>
          <p>Você só encontra aqui</p>
        </div>
      </div>
    </section>
  );
}
