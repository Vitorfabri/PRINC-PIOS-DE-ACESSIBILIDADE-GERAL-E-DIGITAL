// aumentar e diminuir a fonte
var tamanho = 100;

function mudarFonte() {
  document.documentElement.style.fontSize = tamanho + "%";
  localStorage.setItem("fonte", tamanho);
}

document.getElementById("fonte-mais").onclick = function () {
  if (tamanho < 160) {
    tamanho = tamanho + 10;
    mudarFonte();
  }
};

document.getElementById("fonte-menos").onclick = function () {
  if (tamanho > 80) {
    tamanho = tamanho - 10;
    mudarFonte();
  }
};

document.getElementById("fonte-reset").onclick = function () {
  tamanho = 100;
  mudarFonte();
};

// alto contraste
var btnContraste = document.getElementById("contraste");

btnContraste.onclick = function () {
  var ligado = document.body.classList.toggle("alto-contraste");
  btnContraste.setAttribute("aria-pressed", ligado);
  localStorage.setItem("contraste", ligado);
};

// leitura fácil
var btnLeitura = document.getElementById("leitura");

btnLeitura.onclick = function () {
  var ligado = document.body.classList.toggle("leitura");
  btnLeitura.setAttribute("aria-pressed", ligado);
  localStorage.setItem("leitura", ligado);
};

// quando a página abre, volta o que a pessoa tinha escolhido
if (localStorage.getItem("fonte")) {
  tamanho = parseInt(localStorage.getItem("fonte"));
  mudarFonte();
}
if (localStorage.getItem("contraste") === "true") {
  document.body.classList.add("alto-contraste");
  btnContraste.setAttribute("aria-pressed", true);
}
if (localStorage.getItem("leitura") === "true") {
  document.body.classList.add("leitura");
  btnLeitura.setAttribute("aria-pressed", true);
}