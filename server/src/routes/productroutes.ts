import {
  addProdutos,
  getProdutos,
  TopVendidos,
  getAtualizacoes,
  getClients,
  AddClients,
  AllVendas,
  taxa_sucesso,
  vendas_vs_vendas_ano_anterior,
  excluirProduto,
  editarProduto,
  editarClient,
  excluirClient,
  getUser
} from "../controllers/productcontrollers";
import { Router } from "express";

const router = Router();

router.get("/produtos", getProdutos);
router.post("/addprodutos", addProdutos);
router.put("/editarproduto", editarProduto);
router.delete("/excluirproduto/:id", excluirProduto);

router.post("/addclient", AddClients);
router.get("/getclient", getClients);
router.put("/editarclient", editarClient);
router.delete("/excluirclient/:id", excluirClient);
router.get("/getuser", getUser);

router.get("/topvendidos", TopVendidos);
router.get("/getatualizacoes", getAtualizacoes);
router.get("/allvendas", AllVendas);
router.get("/taxasucesso", taxa_sucesso);
router.get("/crecimento", vendas_vs_vendas_ano_anterior);

export default router;

