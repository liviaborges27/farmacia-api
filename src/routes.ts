import { Router } from "express"; // Importa o módulo Router do express
import type { Request, Response } from "express"; // Importa os módulos de requisição e resposta
import ClienteController from "./controller/ClienteController.js";
import MedicamentoController from "./controller/MedicamentoController.js";


const router = Router(); // cria uma instância de Router

router.get("/api", (req: Request, res: Response) => {
    res.status(200).json({ mensagem: "Olá, seja bem-vindo!" });
});

/**
 * Endpoints (rotas) para Clientes
 */
// Retorna a lista com todos os clientes
router.get("/api/clientes", ClienteController.todos);
// Cadastra um novo cliente
router.post("/api/cliente", ClienteController.novo);
// Retorna um cliente a partir do CPF
router.get("/api/clientes/:cpf", ClienteController.cliente);

// Retorna a lista com todos os medicamentos
router.get("/api/medicamento", MedicamentoController.todos);
// Cadastra um novo medicamento
router.post("/api/medicamento", MedicamentoController.novo);
// Retorna um medicamento a partir do Principio Ativo
router.get("/api/medicamento/:principioAtivo", MedicamentoController.listarParametro);

export { router }; // Exporta o roteador