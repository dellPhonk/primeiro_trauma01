import { conection } from './conection.js';

export async function listarPilotosF1() {
    let COMANDO = `
        SELECT *FROM pilotosF1;
    `
    const [registros] = await conection.query(COMANDO)
    return registros;
}

export async function inserirPilotos(novosPilotos) {
    let COMANDO = `
        insert into pilotosF1 ( nm_piloto, nm_pais, idade, qtd_titulos)
        values (?, ?, ?, ?);
    `

    const [info] = await conection.query(COMANDO, [
        novosPilotos.nm_piloto, 
        novosPilotos.nm_pais, 
        novosPilotos.idade, 
        novosPilotos.qtd_titulos
    ]);
    return info.insertId;
}