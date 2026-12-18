
const button = document.getElementById("pay");
const result = document.getElementById("result");

button.addEventListener("click", () => {
  const registro = {
    id: "DEMO-" + Date.now(),
    date: new Date().toISOString(),
    brand: "Cartão demonstrativo",
    value: 5.99,
    status: "Simulação concluída"
  };

  const key = "loja_demo_logs";

  const logs = JSON.parse(
    localStorage.getItem(key) || "[]"
  );

  logs.push(registro);

  localStorage.setItem(key, JSON.stringify(logs));

  result.textContent =
    "Compra demonstrativa concluída!";

  button.textContent = "Simulação concluída";
  button.disabled = true;
});
