import { conection } from './conection.js'

export async function listarDesenhos() {
    let COMANDO = `
        SELECT *FROM desenhos;
    `

    const [registros] = await conection.query(COMANDO)
    return registros; 
}

export async function inserirDesenhos(novosDesenhos) {
    let COMANDO = `
    insert into desenhos (nm_desenho, categoria, ano_lancamento, qtd_episodios)
    values (?, ?, ?, ?);

    `

    const [info] = await conection.query(COMANDO,
        [
            novosDesenhos.nm_desenho,
            novosDesenhos.categoria,
            novosDesenhos.ano_lancamento,
            novosDesenhos.qtd_episodios
        ])
        return info.insertId;
}