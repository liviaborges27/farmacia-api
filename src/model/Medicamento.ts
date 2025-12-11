import type { MedicamentoDTO } from "../interface/MedicamentoDTO.js";
import { DatabaseModel } from "./DatabaseModel.js"; // Importa a classe DatabaseModel

const database = new DatabaseModel().pool; // Inicializa o pool de conexões com o banco de dados

class Medicamento{

    // Atributos
    private idMedicamento: number = 0;
    private nome: string;    // Nome do Medicamento
    private fabricante: string;     // Fabricante do Medicamento
    private principioAtivo: string;       // Principio Ativo do Medicamento
    private dataValidade: Date;     // Data de validade do medicamento
    private preco: number; // Preço do medicamento
   

    /**
     * Construtor da classe Medicamento
     * @param _nome
     * @param _fabricante
     * @param _principioAtivo
     * @param _dataValidade
     * @param _preco
     */
    constructor(
        _nome: string,
        _fabricante: string,
        _principioAtivo: string,
        _dataValidade: Date,
        _preco: number
    ) {
        this.nome = _nome;
        this.fabricante = _fabricante;
        this.principioAtivo = _principioAtivo;
        this.dataValidade = _dataValidade;
        this.preco = _preco
    }

    /**
     * 
     * @returns 
     */
    public getIdMedicamento(): number {
        return this.idMedicamento;
    }

    /**
     * 
     * @param idMedicamento
     */
    public setMedicamento(idMedicamento: number): void {
        this.idMedicamento = idMedicamento;
    }

    /**
     * 
     * @returns 
     */
    public getNome(): string {
        return this.nome;
    }

    /**
     * 
     * @param nome
     */
    public setNome(nome: string): void {
        this.nome = nome;
    }

    /**
     * 
     * @returns 
     */
    public getFabricante(): string {
        return this.fabricante;
    }

    /**
     * 
     * @param fabricante
     */
    public setFabricante(fabricante: string): void {
        this.fabricante = fabricante;
    }

    /**
     * 
     * @returns 
     */
    public getPrincipioAtivo(): string {
        return this.principioAtivo;
    }

    /**
     * 
     * @param principioAtivo
     */
    public setPrincipioAtivo(principioAtivo: string): void {
        this.principioAtivo = principioAtivo;
    }
    /**
     * 
     * @returns 
     */
    public getDataValidade(): Date {
        return this.dataValidade;
    }

    /**
     * 
     * @param dataValidade
     */
    public setDataValidade(dataValidade: Date): void {
        this.dataValidade = dataValidade;
    }

    /**
     * 
     * @returns 
     */
    public getPreco(): number {
        return this.preco;
    }

    /**
     * 
     * @param preco
     */
    public setPreco(preco: number): void {
        this.preco = preco;
    }
    

    /**
     * 
     * @returns lista com medicamentos
     * @returns valor nulo em caso de erro na consulta
     */
    static async listarMedicamento(): Promise<Array<Medicamento> | null> {
        try {
            // Cria uma lista vazia que irá armazenar os objetos do tipo Medicamento
            let listaMedicamento: Array<Medicamento> = [];

            // Define a consulta SQL que irá buscar todos os registros da tabela 'medicamento'
            const querySelectMedicamento = `SELECT * FROM medicamento;`;

            // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectMedicamento);

            // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((medicamentoBD) => {
              
                const novoMedicamento: Medicamento = new Medicamento(
                    medicamentoBD.nome,
                    medicamentoBD.fabricante,
                    medicamentoBD.principio_ativo,
                    medicamentoBD.data_validade,
                    medicamentoBD.preco
                );

              
                 novoMedicamento.setMedicamento(medicamentoBD.id_medicamento);

                
                listaMedicamento.push(novoMedicamento);
            });

            
            return listaMedicamento;
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
    }

    /**
     * 
     * 
     * @param medicamento objeto a ser inserido no banco
     * @returns **true** caso a inserção tenha sido feita, **false** em caso de erro
     */
    static async cadastrarMedicamento(medicamento: MedicamentoDTO): Promise<boolean> {
        try {
            // Define a query SQL para inserir um novo medicamento na tabela 'medicamento'
            // Os valores serão passados como parâmetros ($1, $2, $3)
            // O comando RETURNING retorna o id_medicamento gerado automaticamente pelo banco
            const queryInsertMedicamento = `INSERT INTO medicamento (nome, fabricante, principioAtivo, dataValidade, preco)
                                VALUES
                                ($1, $2, $3, $4, $5, $6)
                                RETURNING id_medicamento;`;

            // Executa a query no banco de dados, passando os dados do medicamento como parâmetros

            const respostaBD = await database.query(queryInsertMedicamento, [
                 medicamento.nome.toUpperCase(), // nome do medicamento em letra maiúscula
                 medicamento.fabricante.toUpperCase(), // fabricante do medicamento em letra maiúscula
                 medicamento.principioAtivo.toUpperCase(), // principio ativo do medicamento em letra maiúscula
                medicamento.dataValidade, // Validade do medicamento 
                medicamento.preco // preço do medicamento
               
            ]);

           
            if (respostaBD.rows.length > 0) {
                
                console.info(`Medicamento cadastrado com sucesso. ID: ${respostaBD.rows[0].id_medicamento}`);

                // Retorna true indicando que o cadastro foi realizado com sucesso
                return true;
            }

            // Se nenhuma linha foi retornada, significa que o cadastro falhou
            // Retorna false indicando falha na operação
            return false;
        } catch (error) {
            // Em caso de erro na execução da query, exibe uma mensagem de erro no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna false indicando que houve uma falha na operação
            return false;
        }
    
     }
     static async listarMedicamentoPorPrincipioAtivo(principioAtivo: string): Promise<Array<Medicamento> | null>  {
        try {
             // Cria uma lista vazia que irá armazenar os objetos do tipo Medicamento por princípio ativo
            const listaMedicamentoPorPrincipioAtivo: Array<Medicamento> = [];
           // Define a consulta SQL que irá buscar todos os registros da tabela 'medicamento em Principio Ativo'
            const querySelectMedicamentoPorPrincipioAtivo = `SELECT * FROM medicamento WHERE principio_ativo = $1;`;
             // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectMedicamentoPorPrincipioAtivo,[principioAtivo]);
             // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((medicamentoBD) => {
              
                const novoMedicamento: Medicamento = new Medicamento(
                    medicamentoBD.nome,
                    medicamentoBD.fabricante,
                    medicamentoBD.principio_ativo,
                    medicamentoBD.data_validade,
                    medicamentoBD.preco
                );
                 novoMedicamento.setMedicamento(medicamentoBD.id_medicamento);

                
                listaMedicamentoPorPrincipioAtivo.push(novoMedicamento);
            });
            return listaMedicamentoPorPrincipioAtivo;
        
         
        
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
         }
        }
        
export default Medicamento;