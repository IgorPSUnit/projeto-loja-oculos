import Image from "next/image";
import local from "../../../public/local.png";
import telefone from "../../../public/telefone.png";
import email from "../../../public/email.png";
import facebook from "../../../public/fb.png";
import instagram from "../../../public/ig.png";
import twitter from "../../../public/tt.png";
import estilos from "@/componentes/SecaoContatos/SecaoContatos.module.css";

export default function SecaoContatos() {
  return (
    <section className={estilos.container}>
      <div className={estilos.area_texto}>
        <h3>Fale conosco</h3>
        <p>
          Não perca tempo, venha conhecer uma de nossas lojas ou entre em
          contato através de nossas redes sociais ou da central de atendimento.
        </p>
      </div>

      <div className={estilos.area_contatos}>
        <div className={estilos.cards_contato}>
          <h3>Nossos Contatos</h3>
          <div className={estilos.item_contato}>
            <Image
              src={local}
              alt="Ícone de localização"
              className={estilos.icone}
            />
            <span>Nova Iguaçu, RJ</span>
          </div>

          <div className={estilos.item_contato}>
            <Image
              src={telefone}
              alt="Ícone de telefone"
              className={estilos.icone}
            />
            <span>(21) 9999-9999</span>
          </div>

          <div className={estilos.item_contato}>
            <Image
              src={email}
              alt="Ícone de e-mail"
              className={estilos.icone}
            />
            <span>contato@oticavida.com</span>
          </div>
        </div>

        <div className={estilos.cards_contato}>
          <h3>Nossas Redes Sociais</h3>
          <div className={estilos.item_contato}>
            <Image
              src={facebook}
              alt="Ícone de facebook"
              className={estilos.icone}
            />
            <span>/OticaVida</span>
          </div>

          <div className={estilos.item_contato}>
            <Image
              src={instagram}
              alt="Ícone de instagram"
              className={estilos.icone}
            />
            <span>@oticavidarj</span>
          </div>

          <div className={estilos.item_contato}>
            <Image
              src={twitter}
              alt="Ícone de twitter"
              className={estilos.icone}
            />
            <span>@oticavidarj</span>
          </div>
        </div>
      </div>
    </section>
  );
}
