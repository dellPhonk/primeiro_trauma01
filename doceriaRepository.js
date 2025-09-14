import { conection } from './conection.js';

export async function listarDoces() {
    let COMANDO = `
        SELECT *FROM doceria;
    `

    const [registros] = await conection.query(COMANDO)
    return registros;
}

export async function inserirDoces(novosDoces) {
    let COMANDO = `

    insert into doceria ( nm_doce, ano_lancamento, qtd_doces)
    values (?, ?, ?);

    `   

    const [info] = await conection.query(COMANDO,
        [

        novosDoces.nm_doce,
        novosDoces.ano_lancamento,
        novosDoces.qtd_doces
    ])
    return info.insertId;
}