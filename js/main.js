document.addEventListener("DOMContentLoaded", function () {
  var raiz = document.documentElement;

  // Ano atual no rodapé
  var ano = document.getElementById("ano");
  if (ano) { ano.textContent = new Date().getFullYear(); }

  // Alternar tema claro/escuro (lembra a escolha)
  var temaBtn = document.querySelector(".tema-btn");
  function aplicarTema(tema) {
    if (tema === "escuro") { raiz.setAttribute("data-tema", "escuro"); }
    else { raiz.removeAttribute("data-tema"); }
    temaBtn.setAttribute("aria-pressed", tema === "escuro");
    temaBtn.setAttribute("title", tema === "escuro" ? "Ativar modo claro" : "Ativar modo escuro");
  }
  var salvo = null;
  try { salvo = localStorage.getItem("tema"); } catch (e) { salvo = null; }
  aplicarTema(salvo === "escuro" ? "escuro" : "claro");
  temaBtn.addEventListener("click", function () {
    var novo = raiz.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
    aplicarTema(novo);
    try { localStorage.setItem("tema", novo); } catch (e) { /* ignora */ }
  });

  // Menu no celular
  var menuBtn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  menuBtn.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", aberto);
  });

  // Frases da Terra-média (página inicial)
  var fraseBtn = document.getElementById("frase-btn");
  if (fraseBtn) {
    var frases = [
      "Até a menor pessoa pode mudar o curso do futuro.",
      "Nem todos os que vagueiam estão perdidos.",
      "É perigoso sair da porta de casa: você pisa na estrada e, se não controlar os pés, não sabe até onde pode ser levado.",
      "Há um bem neste mundo, senhor Frodo, e vale a pena lutar por ele."
    ];
    var ultima = -1;
    fraseBtn.addEventListener("click", function () {
      var i;
      do { i = Math.floor(Math.random() * frases.length); } while (i === ultima);
      ultima = i;
      document.getElementById("frase").textContent = frases[i];
    });
  }

  // Filtro da lista de estudos
  var filtros = document.querySelectorAll(".filtro");
  var itens = document.querySelectorAll("#lista-estudos .card");
  filtros.forEach(function (botao) {
    botao.addEventListener("click", function () {
      var cat = botao.getAttribute("data-cat");
      filtros.forEach(function (b) {
        var ativo = b === botao;
        b.classList.toggle("ativo", ativo);
        b.setAttribute("aria-pressed", ativo);
      });
      itens.forEach(function (item) {
        var cats = item.getAttribute("data-cat").split(" ");
        item.hidden = !(cat === "todos" || cats.indexOf(cat) !== -1);
      });
    });
  });
});
