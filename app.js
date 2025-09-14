
import express from 'express'
import { inserirDesenhos, listarDesenhos } from './desenhosRepository.js';
import { inserirDoces, listarDoces } from './doceriaRepository.js';
import { inserirPacientes, listarPacientes } from './hospitalRepository.js';
import { inserirBolsas, listarBolsas } from './lojadebolsaRepository.js';
import { inserirPilotos, listarPilotosF1 } from './PilotosF1Repository.js';
import { inserirPizzas, listarPizzas } from './pizzariaRepository.js';
import { inserirPresos, listartPresos } from './presidioRepository.js';
import { listarRelogios } from './relogioRepository.js';
import { inserirSorvetes, listarSovertes } from './sorveteriaRepository.js';
import { inserirTreinamento, listarTreinamento } from './treinamentoRepository.js';
const api = express();
api.use(express.json());


// get,post tabela desenhos #1

api.get('/desenhos', async (req, resp) => {
    let registros = await listarDesenhos();
    resp.send(registros);
})

api.post('/desenhos', async (req, resp) => {
    let novosDesenhos = await req.body;

    let id = await inserirDesenhos(novosDesenhos);
    resp.send({ novoid: id });
})

// get,post tabela doceria #2

api.get('/doceria', async (req, resp) => {
    let registros = await listarDoces();
    resp.send(registros);
})

api.post('/doceria' , async (req, resp) =>{
    let novosDoces = await req.body;

    let id = await inserirDoces(novosDoces)
    resp.send({ novoid: id });

})

// get,post tabela hospital #3

api.get('/hospital', async (req, resp) =>{
    let registros = await listarPacientes();
    resp.send(registros);
})

api.post('/hospital', async (req, resp) => {
    let NovosPacientes = await req.body;

    let id = await inserirPacientes(NovosPacientes);
    resp.send({ novoid: id});
})

// get,post tabela lojadebolsa #4

api.get('/lojadebolsa', async (req, resp) =>{
    let registros = await listarBolsas();

    resp.send(registros);
})

api.post('/lojadebolsa', async (req, resp) => {
    let novasBolsas = await req.body;

    let id = await inserirBolsas(novasBolsas);
    resp.send({ novoid: id});
})

// get,post tabela pilotosF1 #5

api.get('/pilotosF1', async (req, resp) =>{
    let registros = await listarPilotosF1();

    resp.send(registros);
})

api.post('/pilotosF1', async (req, resp) =>{
    let novosPilotos = await req.body;

    let id = await inserirPilotos(novosPilotos);
    resp.send({ novoid: id });
})


// get,post tabela pilotosF1 #6

api.get('/pizzaria', async (req, resp) =>{
   let registros = await listarPizzas();
   
   resp.send(registros)
})

api.post('/pizzaria', async (req, resp) => {
    let novasPizzas = await req.body;

    let id = await inserirPizzas(novasPizzas);
    resp.send({ novoid: id })
})

// get,post tabela presidio #7

api.get('/presidio', async (req, resp) => {
    let registros = await listartPresos();
    resp.send(registros);
})

api.post('/presidio', async (req, resp) => {
    let novosPresos = await req.body;

    let id = await inserirPresos(novosPresos);
    resp.send({ novoid: id});
})

// get,post tabela relogio #8
api.get('/relogio', async (req, resp) => {
    let registros = await listarRelogios();
    resp.send(registros);
})

api.post('/relogio', async (req, resp) => {
    let novosRelogio = await req.body;
    let id = await listarRelogios(novosRelogio);

    resp.send({ novoid: id})
})

//get,post tabela sorveteria #9

api.get('/sorveteria', async (req, resp) =>{
    let registros = await listarSovertes();
    resp.send(registros);
})

api.post('/sorveteria', async (req, resp) =>{
    let novosSorvertes = await req.body;
    let id = await inserirSorvetes(novosSorvertes);

    resp.send({novoid: id})
})

//get,post tabela treinamento #10!!!

api.get('/treinamento', async (req, resp) => {
    let registros = await listarTreinamento();
    resp.send(registros);
})

api.post('/treinamento', async (req, resp) => {
    let novosExercicios = await req.body;
    let id = await inserirTreinamento(novosExercicios);

    resp.send({ novoid: id})
})

api.listen(5010, () => console.log('API subiu com sucesso!'));