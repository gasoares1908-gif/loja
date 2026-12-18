
const KEY = "loja_demo_logs";

function getLogs() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function render() {
  const data = getLogs();
  const tbody = document.getElementById("logs");

  tbody.replaceChildren();

  document.getElementById("total").textContent =
    data.length;

  document.getElementById("approved").textContent =
    data.filter(x => x.status === "Simulação concluída").length;

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  document.getElementById("amount").textContent =
    total.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  document.getElementById("empty").hidden =
    data.length > 0;

  data.slice().reverse().forEach(item => {
    const tr = document.createElement("tr");

    const values = [
      new Date(item.date).toLocaleString("pt-BR"),
      item.id,
      item.brand,
      item.value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      }),
      item.status
    ];

    values.forEach((value, index) => {
      const td = document.createElement("td");

      if (index === 4) {
        const badge = document.createElement("span");
        badge.className = "status";
        badge.textContent = value;
        td.appendChild(badge);
      } else {
        td.textContent = value;
      }

      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

document.getElementById("refresh").onclick = render;

document.getElementById("clear").onclick = () => {
  if (confirm("Apagar o histórico demonstrativo?")) {
    localStorage.removeItem(KEY);
    render();
  }
};

render();
