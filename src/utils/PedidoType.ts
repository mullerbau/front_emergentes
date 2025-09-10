import type { ProdutoType } from "./ProdutoType";

export type PedidoType = {
  id: number;
  clienteId: string;
  produtoId: number;
  produto: ProdutoType;
  descricao: string;
  status: string | null; // Renomeado 'resposta' para 'status'
  createdAt: string;
  updatedAt: string | null;
};