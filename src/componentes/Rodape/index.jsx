import estilos from "@/componentes/Rodape/Rodape.module.css";

export default function Rodape() {
  return (
    <section className={estilos.container}>
      <div className={estilos.container_content}>
        <p>© 2022 Óticas Vida. - Todos os direitos reservados.</p>
      </div>
    </section>
  );
}
