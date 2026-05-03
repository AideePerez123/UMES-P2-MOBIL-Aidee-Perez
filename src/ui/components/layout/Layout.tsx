import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen bg-base-200">
        <header className="bg-primary text-primary-content p-4 text-center shadow-md">
            <h1 className="text-2xl font-bold">Primer Parcial Aperez</h1>
        </header>
        
        <main className="flex-1 p-4 max-w-3xl mx-auto w-full">
            {children}
        </main>
        
        <footer className="bg-primary text-primary-content p-4 text-center">
            UMES - PWA de clientes
        </footer>
        </div>
    )
}