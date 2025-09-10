import { Link } from "react-router-dom";
import type { ProdutoType } from "../utils/ProdutoType";

export function CardProduto({ data }: { data: ProdutoType }) {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
      <img className="rounded-t-lg h-60 w-full object-cover" src={data.imagem} alt={data.nome} />
      <div className="p-5">
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {data.nome}
        </h5>
        <p className="mb-3 font-extrabold text-gray-700 dark:text-gray-400">
          Preço R$: {Number(data.preco).toLocaleString("pt-br", {
            minimumFractionDigits: 2,
          })}
        </p>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
          Estoque: {data.estoque} unidades
        </p>
        <Link
          to={`/detalhes/${data.id}`}
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-yellow-500 rounded-lg hover:bg-yellow-600 focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:bg-yellow-500 dark:hover:bg-yellow-600 dark:focus:ring-yellow-800"
        >
          Ver Detalhes
          <svg
            className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}