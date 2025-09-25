import Formulario from "./componentes/Formulario"

function App(){
  return(
    <>
      <header className=" bg-blue-400 py-10">
        <div className=" flex justify-between mx-auto max-w-4xl">
          <h1 className=" text-center font-semibold">Contador de Calorias</h1>
        </div>
      </header>

      <section className=" bg-blue-300 py-20 px-4">
        <div className=" max-w-4xl mx-auto">
          <Formulario/>
        </div>
      </section>

    
    
    </>


    






  )
}

export default App