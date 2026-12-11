import { juegos } from "../utils/juegos";
import { Tarjetajuegosjsx } from "./tarjeta-juegos";

function GrillaJuegosjsx() {
  return (

    <div>
      <h1></h1>
      {
        juegos.map((juego) => (
          <Tarjetajuegosjsx juego={juego } />
        ))}


    </div>
  );
}

export default GrillaJuegosjsx;
