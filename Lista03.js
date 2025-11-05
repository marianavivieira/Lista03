//  Ex 01: Implemente uma função que receba uma lista de cores e, usando map, altere a cor de fundo de cada elemento <li> de acordo com o seu índice.
const cores = ["verde", "vermelho", "azul"];

function mapcor() {
  const itens = document.querySelectorAll("li");

  // usa o map no array de cores
  cores.map((cor, i) => {
    itens[i].style.backgroundColor = cor;
  });
}

// ex02:Usando a função filter, selecione apenas os números pares de uma lista de inteiros gerados de 1 a 50 usando unfold. Em seguida, exiba esses valores (usando forEach) em uma lista (<ul>) no DOM, onde cada elemento <li> apresenta o número correspondente.

function mostrarPares() {
  const numeros = [];
  for (let i = 1; i <= 50; i++) {
    numeros.push(i);
  }
  const pares = numeros.filter(n => n % 2 === 0);
  const ul = document.createElement("ul");

  pares.forEach(num => {
    const li = document.createElement("li");
    li.textContent = num;
    ul.appendChild(li);
  });
  document.body.appendChild(ul);
}

// Exe 03: Usando a função filter, selecione apenas os números pares de uma lista de inteiros gerados de 1 a 50 usando unfold. Em seguida, exiba esses valores (usando forEach) em uma lista (<ul>) no DOM, onde cada elemento <li> apresenta o número correspondente.
function unfoldLista() {
  const lista = [];
  for (let i = 1; i <= 50; i++) lista.push(i);
  return lista;
}
function listarPares() {
  const numeros = unfoldLista();
  const pares = numeros.filter(n => n % 2 === 0);
  const ul = document.createElement("ul");
  pares.forEach(num => {
    const li = document.createElement("li");
    li.textContent = num;
    ul.appendChild(li);
  });
  document.body.appendChild(ul);
}

//  Ex 04: Implemente uma funçãoo que use o reduce para concatenar todos os conteúdos texto de todas as divs de uma página.

function juntartexto(){
const divs = document.querySelectorAll("div");
    const textoTotal = [...divs].reduce((acc,div) => {
        return acc.concat("" + div.textContent);
    }, "");

    const p = document.createElement("p");
    p.textContent = textoTotal;
    document.body.appendChild(p);
}

//Ex 05 Implemente uma funçãoo que, a partir de uma lista de objetos representando alunos e suas notas, utilize filter para selecionar apenas os alunos com nota maior ou igual a 7, e então aplique map para exibir seus nomes em elementos li dentro de uma lista não ordenada no DOM.
const alunos = [
    {nome: "ana", nota: 9},
    {nome: "carlos", nota: 6},
    {nome: "sabrina", nota: 1, }
];

function listaAprovados() {
    const aprovados = alunos.filter(aluno => aluno.nota >= 7);
    const ul = document.createElement("ul");
    aprovados.map(aluno => {
        const li = document.createElement("li");
        li.textContent = aluno.nome;
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}

listaAprovados();

// Ex06 Implemente uma função que, a partir de uma lista de objetos representando produtos (com campos nome, preço e quantidade), utilize filter para selecionar apenas os produtos com quantidade maior que 5, e então aplique reduce para calcular o valor total do estoque (multiplique o preço pela quantidade de todos os produtos e depois some tudo). Em seguida, insira no DOM um elemento p que exiba o este valor. 

const produtos = [
  { nome: "Monitor", preco: 800, quantidade: 4 },
  { nome: "Teclado", preco: 150, quantidade: 3 },
  { nome: "Mouse", preco: 90, quantidade: 8 },
  { nome: "Notebook", preco: 3500, quantidade: 2 }
];

function calcularEstoque() {
    const selecionados = produtos.filter(produto => produto.quantidade > 5);
    const total = selecionados.reduce((acc, produto) => acc + (produto.preco * produto.quantidade), 0);
    const p = document.createElement("p");
    p.textContent = `Valor total do estoque (quantida > 5): R$ ${total}`
    document.body.appendChild(p);
}

