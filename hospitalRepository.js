import { conection } from './conection.js';

export async function listarPacientes() {
    let COMANDO = `
        SELECT *FROM hospital;
        `

    const [registros] = await conection.query(COMANDO)
    return registros
}

export async function inserirPacientes(NovosPacientes) {
    let COMANDO = `
        insert into hospital ( nm_paciente, tp_doenca, dt_internacao)
        values(?, ?, ?);
    `

    const [info] = await conection.query(COMANDO, [
        NovosPacientes.nm_paciente,
        NovosPacientes.tp_doenca,
        NovosPacientes.dt_internacao
    ])

    return info.insertId;
}