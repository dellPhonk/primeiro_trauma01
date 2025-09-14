import { conection } from './conection.js';

export async function listarSovertes() {
    let COMANDO = `
     SELECT *FROM Sorveteria; 
    `  

    const [registros] = await conection.query(COMANDO)
    return registros;
}

export async function inserirSorvetes(novosSorvertes) {
    let COMANDO = `
        insert into Sorveteria (tp_sorvete, preco, misto, tb_sabor)
        values (?, ?, ?, ?);
    `
    const [info] = await conection.query(COMANDO, [
        novosSorvertes.tp_sorvete,
        novosSorvertes.preco,
        novosSorvertes.misto,
        novosSorvertes.tb_sabor
    ])

    return info.insertId;
}
