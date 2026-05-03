import { useState, type FormEvent } from 'react'

type Props = {
    addCliente: (nombre: string, monto: string) => void;
}

export default function ClienteForm({ addCliente }: Props) {
    const [nombre, setNombre] = useState('');
    const [monto, setMonto] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        addCliente(nombre, monto);
        setNombre('');
        setMonto('');
    }

    return (
    <form onSubmit={handleSubmit} className="card bg-base-100 shadow-md mb-6">
    <div className="card-body flex-col sm:flex-row items-center gap-3">
        <input 
        type="text" 
        placeholder="Nombre del cliente" 
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        className="input input-bordered flex-1" 
        required 
        />
        <input 
        type="number" 
        placeholder="Monto adeudado (Q)" 
        value={monto}
        onChange={e => setMonto(e.target.value)}
        className="input input-bordered w-full sm:w-48 no-spinner" 
        step="0.01" 
        min="0" 
        required 
        />
        <button type="submit" className="btn btn-primary">Agregar</button>
    </div>
    </form>
)
}