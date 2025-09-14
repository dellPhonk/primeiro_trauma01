import { conection } from './conection.js';

export async function listarTreinamento() {
    let COMANDO = `
        select *from treinamento;
    `
    const [registros] = await conection.query(COMANDO)
    return registros
}

export async function inserirTreinamento(novosExercicios) {
    let COMANDO = `
        insert into treinamento (nm_treino, nm_exercicio, nr_series, nr_reps)
        values (?, ?, ?, ?)
    `
    const [info] = await conection.query(COMANDO, [
        novosExercicios.nm_treino,
        novosExercicios.nm_exercicio,
        novosExercicios.nr_series,
        novosExercicios.nr_reps
    ]);

    return info.insertId;
}