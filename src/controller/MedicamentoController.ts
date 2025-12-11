import type { MedicamentoDTO } from "../interface/MedicamentoDTO.js";
import Medicamento from "../model/Medicamento.js";
import type { Request, Response } from "express";

class MedicamentoController extends Medicamento {

    /**
     * 
     * 
     * @param req Requisição do cliente
     * @param res Resposta do servidor
     * @returns 
     * @returns 
     */
    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            // Chama o método listaMedicamento da classe Medicamento para buscar todos os medicamentos no banco de dados
            const listaMedicamento: Array<Medicamento> | null = await Medicamento.listarMedicamento();

            // Retorna uma resposta HTTP com status 200 (OK) e envia a lista de medicamento em formato JSON
            return res.status(200).json(listaMedicamento);
        } catch (error) {
            // Em caso de erro, exibe a mensagem no console para ajudar na depuração
            console.error(`Erro ao consultar modelo. ${error}`);

            // Retorna uma resposta HTTP com status 500 (erro interno do servidor)
            // Envia uma mensagem informando que não foi possível acessar os dados
            return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de medicamentos." });
        }
    }

    //Chama o  modelo para obter o modelo selecionado e devolve ao cliente
    /**
     * F
     * @param req 
     * @param res 
     * @returns
     * @returns 
     * @returns 
     */
    
    static async novo(req: Request, res: Response): Promise<Response> {
        try {
            // Extrai os dados enviados pelo cliente na requisição HTTP (normalmente via POST)
            // Esses dados devem estar no corpo da requisição e seguir o formato da interface MedicamentoDTO
            const dadosRecebidosMedicamento = req.body;

            // validação de dados ...

            // Chama o método cadastrarMedicamento da classe Medicamento, passando os dados recebidos
            // Esse método deve inserir o medicamento no banco de dados e retornar true ou false
            const respostaModelo = await Medicamento.cadastrarMedicamento(dadosRecebidosMedicamento);


            // Verifica se o cadastro foi bem-sucedido
            if (respostaModelo) {
                // Se sim, retorna uma resposta HTTP com status 201 (Created)
                // Envia uma mensagem informando que o medicamento foi cadastrado com sucesso
                return res.status(201).json({ mensagem: "Medicamento cadastrado com sucesso." });
            } else {
                // Se não, retorna uma resposta HTTP com status 400 (Bad Request)
                // Envia uma mensagem informando que houve erro no cadastro
                return res.status(400).json({ mensagem: "Erro ao cadastrar medicamento." });
            }
        } catch (error) {
            // Em caso de erro inesperado (como falha de conexão ou erro interno), exibe a mensagem no console
            console.error(`Erro no Modelo. ${error}`);

            // Retorna uma resposta HTTP com status 500 (Internal Server Error)
            // Envia uma mensagem informando que não foi possível inserir o novo medicamento
            return res.status(500).json({ mensagem: "Não foi possível inserir o medicamento" });
        }
    }
       
    static async listarParametro(req: Request, res: Response): Promise<Response> {
        try {
            // Chama o método listarMedicamemto da classe Medicamento, passando o princípio ativo como argumento
            // Se não encontrar o medicamento, retorna null
            const principioAtivo: string = req.params.principioAtivo as string;
      

            // Verifica se nenhum medicamento foi encontrado com o princípio ativo fornecido
            // Se for o caso, retorna uma resposta HTTP com status 200 (OK) e uma mensagem informando isso
            if (principioAtivo === null) {
                return res.status(200).json({ mensagem: "Nenhum medicamento encontrado com o princípio ativo fornecido." });
            }
                  const respostaModelo = await Medicamento.listarMedicamentoPorPrincipioAtivo(principioAtivo);

            // Se o princípio ativo for válido e o mediacamento existir, retorna o objeto medicamento com status 200 (OK)
            return res.status(200).json(respostaModelo);
        } catch (error) {
            // Em caso de erro, exibe a mensagem no console para ajudar na depuração
            console.error(`Erro ao acesso o modelo. ${error}`);

            // Retorna uma resposta HTTP com status 500 (erro interno do servidor)
            // Envia uma mensagem informando que não foi possível acessar os dados
            return res.status(500).json({ mensagem: "Não foi possível recuperar o medicamento." });
        }
    } 
}

export default MedicamentoController;