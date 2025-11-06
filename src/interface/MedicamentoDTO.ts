// DTO => Data Transfer Object

export interface MedicamentoDTO {
    idMedicamento? : number,  // ID do medicamento (? indica um parâmetro opcional)
    nome: string,      // Nome do Medicamento
    fabricante: string,     // Fabricante do Medicamento
    principioAtivo: string,        // Principio Ativo do Medicamento
    dataValidade: Date,        // Data de validade do medicamento
    preco: number, // Preço do medicamento
    situacao?: boolean  // Situação (cenas para os próximos capítulos)
}