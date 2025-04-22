export interface PetModel{
    _id: string,
    descricao: string,
    castrado: string,
    ONG: string,
    especie: string,
    local: string,
    nome: string,
    porte: string,
    sexo: string,
    tags: string[]
    path: string,
    fotos: string[],
    dataAdocao: Date
}

export interface SearchPetModel{
    documents: [PetModel],
    page: number,
    per_page: number,
    total_documents: number
}