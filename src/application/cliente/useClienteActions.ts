import { useState, useEffect } from "react";
import type { Cliente } from "../../domain/cliente/cliente.types";
import generateId from "../../shared/generateId.util";

const STORAGE_KEY = "clientes_aperez";

export default function useClienteActions() {
    const [clientes, setClientes] = useState<Cliente[]>([]);

useEffect(() => {
    const datos = localStorage.getItem(STORAGE_KEY);
    if (datos) {
    setClientes(JSON.parse(datos));
    }
}, []);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
    }, [clientes]);

    const addCliente = (nombre: string, monto: string) => {
        if (!nombre.trim() || !monto.trim()) return;

    const nuevo: Cliente = {
        id: generateId(),
        nombre: nombre.trim(),
        monto: parseFloat(monto),
        pagado: false,
    };

    setClientes([...clientes, nuevo]);
};

    const onPagado = (id: string) => {
        const actualizados = clientes.map(c => c.id === id ? { ...c, pagado: true } : c);
        setClientes(actualizados);
};

    return {
    clientes,
    addCliente,
    onPagado,
};
}