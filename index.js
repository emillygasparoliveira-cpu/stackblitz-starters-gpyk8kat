const notas = [];
let soma = 0;
let acimaDaMedia = 0;

const notasEntrada = [8.5, 6.0, 7.5, 9.0, 5.5, 4.0, 10.0, 7.0, 8.2, 6.8];

// Processamento dos dados
for (let i = 0; i < 10; i++) {
  const nota = notasEntrada[i];
  notas.push(nota);
  soma += nota;

  if (nota > 7) {
    acimaDaMedia++;
  }
}

// Cálculos finais
const media = soma / notas.length;
const maiorNota = Math.max(...notas);
const menorNota = Math.min(...notas);

// Exibição dos resultados
console.log(`● Média da turma: ${media.toFixed(2)}`);
console.log(`● Maior nota: ${maiorNota}`);
console.log(`● Menor nota: ${menorNota}`);
console.log(`● Alunos acima da média 7: ${acimaDaMedia}`);
// run `node index.js` in the terminal

//Solicite ao usuário uma temperatura inicial e uma final em graus Celsius.

console.log();
console.log('Celsius  | Fahrenheit');
const fahrenheit = 20;
const celsius = 10;

const fahrenheit = celsius * 1.8 + 32;
console.log(`${celsius}°C equivale a ${fahrenheit}°F`);
