import { categories } from "../data/data"
import { useState } from "react"


export default function Formulario() {

    const [conjunto, setConjunto] = useState({

        categoria: 1,
        actividad: '',
        cantidad: 0
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value, type } = e.target;
        setConjunto({
            ...conjunto,
            [id]: type === 'number' ? Number(value) : value
        })
    }

    const esValido = () => {
        const {actividad, cantidad} = conjunto
        return actividad.trim() !== '' && cantidad > 0
    }

  return (
    <form className=" space-y-5 bg-amber-100 shadow p-10 rounded-lg">
        <div className=" grid grid-cols-1 gap-3">

            <label htmlFor="categoria" className=" font-semibold">Categoria</label>
            <select id="categoria" className=" rounded-lg bg-white p-2 w-full"
            value={conjunto.categoria}
            onChange={handleChange}>

                {categories.map(categoria => (
                    <option
                    key={categoria.id}
                    value={categoria.id}
                    >
                        {categoria.name}
                    </option>
                ))}
            </select>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="actividad" className=" font-semibold">Actividad
                <input type="text" id="actividad" className=" rounded-lg bg-white p-2 w-full" placeholder="Comida, ensalada, ejercicio, pesas, etc."
                value={conjunto.actividad}
                onChange={handleChange}/>
            </label>

        </div>

        <div className=" grid-grid-cols-3 gap-3">
            <label htmlFor="cantidad" className=" font-semibold">Cantidad</label>
            <input type="number" id="cantidad" className=" rounded-lg bg-white p-2 w-full" placeholder="Ingresa la cantidad" value={conjunto.cantidad} onChange={handleChange}/>
        </div>

        <div>
            <input type="submit" className=" bg-black text-white rounded-lg w-full p-2 text-center cursor-pointer font-bold disabled:opacity-10" value={"ENVIAR"}
            disabled={!esValido()}/>
        </div>

    </form>
  )
}
