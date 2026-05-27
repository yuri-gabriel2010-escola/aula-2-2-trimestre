// Aula 2: Objetos em Java Script.
//Criar um objeto chamado aluno.
//----------Ex1----------
let aluno = {
nome: 'maria',
idade: 16,
turma: '2°A'
}

console.log(aluno);
console.log('a turma do objeto é: ', aluno.turma);

//----------Ex2----------
let carro = {
  marca: 'Chevrollet',
  modelo: 'Prisma',
  ano: 2020
}
console.log(carro);
carro.marca = 'toyota';
carro.modelo = 'corolla';
carro.ano = 2021;
console.log(carro);
