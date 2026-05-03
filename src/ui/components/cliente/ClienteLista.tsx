import ClienteItem from "./ClienteItem";
import type { Cliente } from "../../../domain/cliente/cliente.types"

type Props = {
    clientes: Cliente[];
    onPagado: (id: string) => void;
    }

    export default function ClienteLista({ clientes, onPagado }: Props) {
    if (clientes.length === 0) {
    }

    return (
        <ul className="flex flex-col gap-3 mt-4">
        {clientes.map((cliente) => (
            <ClienteItem key={cliente.id} cliente={cliente} onPagado={onPagado} />
        ))}
        </ul>
    )
}