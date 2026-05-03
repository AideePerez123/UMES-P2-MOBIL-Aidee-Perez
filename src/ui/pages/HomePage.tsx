import ClienteForm from '../components/cliente/ClienteForm'
import ClienteLista from '../components/cliente/ClienteLista'
import useClienteActions from '../../application/cliente/useClienteActions'

export default function HomePage() {
    const { clientes, addCliente, onPagado } = useClienteActions();

    return (
        <div>
        <h1 className="text-4xl font-bold text-center text-primary mb-8">
        </h1>
        <ClienteForm addCliente={addCliente} />
        <ClienteLista clientes={clientes} onPagado={onPagado} />
        </div>
    )
}