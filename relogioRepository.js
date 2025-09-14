import { conection } from './conection.js';

export async function listarRelogios() {
    let COMANDO = `
        SELECT *FROM relogio;
    `

    const [ registros ] = await conection.query(COMANDO);
    return registros;
}

export async function inserirRelogios(novosRelogio) {
    let COMANDO = `
        insert into relogio ( nm_relogio, vl_relogio, bt_destaque, qtd_destaque)
        values ( ?, ?, ?, ?)
    `

    const [info] = await conection.query(COMANDO, [
        novosRelogio.nm_relogio, 
        novosRelogio.vl_relogio, 
        novosRelogio.bt_destaque, 
        novosRelogio.qtd_destaque
    ])

    return info.insertId;
}