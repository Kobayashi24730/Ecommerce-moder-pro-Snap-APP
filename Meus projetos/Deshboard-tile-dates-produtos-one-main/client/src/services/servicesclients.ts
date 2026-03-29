import {API_URL} from "../api/apiClient";
import { Produtos } from './servicesProdutos';
import { clients } from '../../../server/src/database/schema';

export interface Clients {
  id: number,
  nome: string,
  email: string, 
  cargo: string
}

export interface add {
  nome: string,
  senha: string,
  email: string,
  cargo: string
}
export async function getClients(): Promise<Clients[]> {
  const response = await fetch(`${API_URL}/getclient`);

  if(!response.ok){
    throw new Error("Erro ao coletar data dos clients!!");
  }

  const data = await response.json();
  return data?.dado ?? [];
}

export async function addClient(produto: Omit<clients, "id">) {
  const response = await fetch(`${API_URL}/addclient`, {
    method: "POST",
    headers: {'Content-Type': 'application/json', },
    body: JSON.stringify(produto)
  });

  if(!response.ok){
    throw new Error("Erro ao cadastrar o client");
  }

  const data = await response.json();
  return data?.data ?? [];
}


export async function editarClient(id: number, nome: string, senha: string, email: string, cargo: string) {
  const response = await fetch(`${API_URL}/editarclient`, {
    method: "PUT",
    headers: { 'Content-Type': 'application/json', },
    body: JSON.stringify({
      id, nome, senha, email, cargo
    })
  });

  if(!response.ok){
    throw new Error("Erro ao editar o client");
  }

  const data = await response.json()
  return data?.data ?? [];
}


export async function excluirClient(id: number){
  const response = await fetch(`${API_URL}/excluirclient/${id}`, {
    method: "DELETE"
  });

  if(!response.ok){
    throw new Error("Erro ao excluir client");
  }

  const data = await response.json();
  return data?.data ?? [];
}
