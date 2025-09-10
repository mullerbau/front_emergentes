import type { MarcaType } from "./MarcaType";

export type ProdutoType = {
  id: number;
  nome: string; // Substitui 'modelo'
  descricao: string; // Substitui 'acessorios' e 'combustivel'
  preco: number;
  emDestaque: boolean; // Substitui 'destaque'
  imagem: string; // Substitui 'foto'
  estoque: number; // Adiciona a quantidade de produtos em estoque
  // categoria: CategoriaType; // Exemplo de como adicionar uma nova categoria
  // categoriaId: number;
  createdAt: Date;
  updatedAt: Date;
};