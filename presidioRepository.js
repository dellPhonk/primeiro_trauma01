import { conection } from './conection.js';

export async function listartPresos() {
    let COMANDO = `
        SELECT *FROM presidio;
    `
    const [registros] = await conection.query(COMANDO);
    return registros;
}

export async function inserirPresos(novosPresos) {
    let COMANDO = `
        insert into presidio ( nm_preso, nm_crime, entrada_pena, saida_pena)
        values (?, ?, ?, ?)
    `
    const [info] = await conection.query(COMANDO, [
        novosPresos.nm_preso, 
        novosPresos.nm_crime, 
        novosPresos.entrada_pena, 
        novosPresos.saida_pena
    ])

    return info.insertId
}