import { conection } from './conection.js'

export async function listarBolsas() {
    let COMANDO = `
        SELECT *FROM lojadebolsa;
    `

    const [registros] = await conection.query(COMANDO);
    return registros;
}

export async function inserirBolsas(novasBolsas) {
    let COMANDO = `
        insert into lojadebolsa ( nm_bolsa, preco, tp_bolsa, tamanho)
        values (?, ?, ?, ?);
    `
    const [info] = await conection.query(COMANDO, [
        novasBolsas.nm_bolsa,
        novasBolsas.preco,
        novasBolsas.tp_bolsa,
        novasBolsas.tamanho
    ]);

    return info.insertId;
}