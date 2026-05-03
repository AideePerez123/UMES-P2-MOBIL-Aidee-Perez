import type { Cliente } from "../../../domain/cliente/cliente.types"

type Props = {
    cliente: Cliente;
    onPagado: (id: string) => void;
}

export default function ClienteItem({ cliente, onPagado }: Props) {
    return (
        <div className={`card bg-base-100 shadow-md transition-all duration-500 ${cliente.pagado ? 'opacity-50 scale-95 bg-success/10' : ''}`}>
        <div className="card-body flex-row items-center justify-between p-4">
            <div>
            <h3
                className={`text-xl font-semibold transition-all duration-300 ${cliente.pagado ? 'text-success' : 'text-base-content'}`}
                style={{ textDecoration: cliente.pagado ? 'line-through' : 'none' }}
            >
                {cliente.nombre}
            </h3>
            <p className="text-sm text-base-content/60 mt-1">
                Debe: <span className="font-bold text-error">Q {cliente.monto.toFixed(2)}</span>
            </p>
            </div>
            <button 
            onClick={() => onPagado(cliente.id)} 
            disabled={cliente.pagado}
            className={`btn btn-sm ${cliente.pagado ? 'btn-disabled' : 'btn-success'}`}
            >
            {cliente.pagado ? 'Pagado' : 'Pagar'}
            </button>
        </div>
    </div>
)
}