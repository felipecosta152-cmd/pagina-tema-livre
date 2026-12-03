const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const texto = document.getElementById("idade").value.trim();
  if (texto === "") {
    resultado.textContent = "Preencha a idade";
    return;
  }
  const idade = Number(texto);
  if (!Number.isInteger(idade) || idade < 1 || idade > 20) {
    resultado.textContent = "Digite uma idade de 1 a 20";
    return;
  }
  resultado.textContent = "Em idade humana: " + idade * 7 + " anos";
});
