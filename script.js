// ===== Tabs =====
const tabs = document.querySelectorAll('[role="tab"]');
const tabPanels = document.querySelectorAll('[role="tabpanel"]');

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Resetar todas as abas
    tabs.forEach((t) => {
      t.setAttribute("aria-selected", "false");
      t.classList.remove("tab-active");
      t.classList.add(
        "border-transparent",
        "hover:text-gray-600",
        "hover:border-gray-300"
      );
    });

    // Ativar aba clicada
    tab.setAttribute("aria-selected", "true");
    tab.classList.add("tab-active");
    tab.classList.remove(
      "border-transparent",
      "hover:text-gray-600",
      "hover:border-gray-300"
    );

    // Mostrar painel certo
    const targetPanelId = tab.getAttribute("aria-controls");
    tabPanels.forEach((panel) => {
      if (panel.id === targetPanelId) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    });
  });
});

// ===== Chart.js no Plano Financeiro =====
const financeTab = document.getElementById("financeiro-tab");
let investmentChartInstance = null;

const chartData = {
  labels: [
    "Investimentos Fixos (Máquinas, Móveis)",
    "Capital de Giro (Estoque, Caixa)",
    "Investimentos Pré-Operacionais (Reforma, Taxas)",
  ],
  datasets: [
    {
      label: "Composição do Investimento Inicial",
      data: [50, 40, 10], // valores em %
      backgroundColor: [
        "rgba(20, 184, 166, 0.7)",
        "rgba(15, 118, 110, 0.7)",
        "rgba(13, 148, 136, 0.5)",
      ],
      borderColor: [
        "rgba(20, 184, 166, 1)",
        "rgba(15, 118, 110, 1)",
        "rgba(13, 148, 136, 1)",
      ],
      borderWidth: 1,
    },
  ],
};

const chartConfig = {
  type: "doughnut",
  data: chartData,
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.label || "";
            if (label) {
              label += ": ";
            }
            if (context.parsed !== null) {
              label += context.parsed + "%";
            }
            return label;
          },
        },
      },
    },
  },
};

financeTab.addEventListener("click", () => {
  requestAnimationFrame(() => {
    if (!investmentChartInstance) {
      const ctx = document.getElementById("investmentChart").getContext("2d");
      investmentChartInstance = new Chart(ctx, chartConfig);
    }
  });
});
