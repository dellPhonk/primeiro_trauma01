import { conection } from './conection.js';

export async function listarPizzas() {
    let COMANDO = `
     SELECT *FROM pizzaria;
    `

    const [registros] = await conection.query(COMANDO)
    return registros;
}

export async function inserirPizzas(novasPizzas) {
    let COMANDO = await `
        insert into pizzaria ( nm_pizza, preco, disponivel, tp_pizza, ingredientes)
        values (?, ?, ?, ?, ?)
    `
    const [info] = await conection.query(COMANDO, [
        novasPizzas.nm_pizza, 
        novasPizzas.preco, 
        novasPizzas.disponivel, 
        novasPizzas.tp_pizza, 
        novasPizzas.ingredientes
    ])
    return info.insertId;
}