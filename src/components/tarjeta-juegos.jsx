export function Tarjetajuegosjsx(props) {
  const {juego} = props

  return (
    <div style={{
      border: "2px solid white", borderRadius: "20px"}}>
        <p>{juego.icono}</p> <p>{juego.titulo}</p>
      <p> ID: {juego.id}</p>
      <p> Genero: {juego.genero}</p>
      <p> año: {juego.anio}</p>
    </div>
)
}
