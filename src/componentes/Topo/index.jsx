import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/logo.png";
import estilos from "@/componentes/Topo/Topo.module.css";

export default function Topo() {
  return (
    <div className={estilos.container}>
      <div className={estilos.container_topo}>
        <Image
          className={estilos.logo_img}
          src={Logo}
          alt="Logo Marca Oticas"
        />
        <div className={estilos.container_links}>
          <Link className={estilos.link} href="#">
            PRODUTOS
          </Link>
          <Link className={estilos.link} href="#">
            SOBRE
          </Link>
          <Link className={estilos.link} href="#">
            CONTATO
          </Link>
        </div>
      </div>
    </div>
  );
}
