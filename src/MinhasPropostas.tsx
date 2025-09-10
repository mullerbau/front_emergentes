import './MinhasPropostas.css'
import { useEffect, useState } from "react";
import { useClienteStore } from "./context/ClienteContext";
import type { PedidoType } from "./utils/PedidoType";

const apiUrl = import.meta.env.VITE_API_URL

export default function MeusPedidos() {
    const [pedidos, setPedidos] = useState<PedidoType[]>([])
    const { cliente } = useClienteStore()

    useEffect(() => {
        async function buscaDados() {
            const response = await fetch(`${apiUrl}/pedidos/${cliente.id}`)
            const dados = await response.json()
            setPedidos(dados)
        }
        buscaDados()
    }, [])

    function dataDMA(data: string) {
        const ano = data.substring(0, 4)
        const mes = data.substring(5, 7)
        const dia = data.substring(8, 10)
        return dia + "/" + mes + "/" + ano
    }

    const pedidosTable = pedidos.map(pedido => (
        <tr key={pedido.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                <p><b>{pedido.produto.nome}</b></p>
                <p className='mt-3'>Preço R$: {Number(pedido.produto.preco).toLocaleString("pt-br", { minimumFractionDigits: 2 })}</p>
            </th>
            <td className="px-6 py-4">
                <img src={pedido.produto.imagem} className="fotoProduto" alt="Foto do Produto" />
            </td>
            <td className="px-6 py-4">
                <p><b>{pedido.descricao}</b></p>
                <p><i>Enviado em: {dataDMA(pedido.createdAt)}</i></p>
            </td>
            <td className="px-6 py-4">
                {pedido.status ?
                    <>
                        <p><b>{pedido.status}</b></p>
                        <p><i>Respondido em: {dataDMA(pedido.updatedAt as string)}</i></p>
                    </>
                    :
                    <i>Aguardando...</i>}
            </td>
        </tr>
    ))

    return (
        <section className="max-w-7xl mx-auto">
            <h1 className="mb-6 mt-4 text-3xl font-extrabold leading-none tracking-tight text-gray-900 md:text-4xl lg:text-5xl dark:text-white">
                Listagem de <span className="underline underline-offset-3 decoration-8 decoration-yellow-400 dark:decoration-yellow-600">Meus Pedidos</span>
            </h1>

            {pedidos.length === 0 ?
                <h2 className="mb-4 mt-10 text-3xl font-extrabold leading-none tracking-tight text-gray-900 md:text-4xl dark:text-white">
                    &nbsp;&nbsp; Ah... Você ainda não fez pedidos. 🙄
                </h2>
                :
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Produto
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Foto
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Pedido
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {pedidosTable}
                    </tbody>
                </table>
            }
        </section>
    )
}