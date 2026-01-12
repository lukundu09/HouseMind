let priceChart, roiChart, investmentChart, marketTierChart;

async function fetchMarketData(state) {
  try {
    const res = await fetch("http://192.168.137.1:8000/market_comparison", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state }),
    });
    if (!res.ok) throw new Error("API error");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

function updateCards(data) {
  document.getElementById("cardTotalHouses").textContent =
    data.total_no_of_houses;

  // Find city for highest price
  const priceEntries = Object.entries(data.average_price);
  const highPriceEntry = priceEntries.reduce(
    (max, entry) => (entry[1] > max[1] ? entry : max),
    priceEntries[0]
  );
  const lowPriceEntry = priceEntries.reduce(
    (min, entry) => (entry[1] < min[1] ? entry : min),
    priceEntries[0]
  );

  // Find city for highest ROI
  const roiEntries = Object.entries(data.average_roi);
  const highROIEntry = roiEntries.reduce(
    (max, entry) => (entry[1] > max[1] ? entry : max),
    roiEntries[0]
  );

  document.getElementById("cardHighPrice").textContent = `${
    highPriceEntry[0]
  }: $${highPriceEntry[1].toLocaleString()}`;
  document.getElementById("cardLowPrice").textContent = `${
    lowPriceEntry[0]
  }: $${lowPriceEntry[1].toLocaleString()}`;
  document.getElementById("cardHighROI").textContent = `${
    highROIEntry[0]
  }: ${highROIEntry[1].toFixed(1)}%`;
}

function renderCharts(data) {
  if (priceChart) priceChart.destroy();
  if (roiChart) roiChart.destroy();
  if (investmentChart) investmentChart.destroy();
  if (marketTierChart) marketTierChart.destroy();

  const axisStyle = {
    ticks: {
      font: {
        weight: "bold",
        size: 15,
      },
      color: "#111",
    },
  };

  priceChart = new Chart(document.getElementById("priceChart"), {
    type: "bar",
    data: {
      labels: Object.keys(data.average_price),
      datasets: [
        {
          data: Object.values(data.average_price),
          backgroundColor: "#2563eb",
          borderRadius: {
            topLeft: 8,
            topRight: 8,
            bottomLeft: 0,
            bottomRight: 0,
          },
          borderSkipped: "bottom",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: axisStyle,
        y: axisStyle,
      },
    },
  });

  roiChart = new Chart(document.getElementById("roiChart"), {
    type: "bar",
    data: {
      labels: Object.keys(data.average_roi),
      datasets: [
        {
          data: Object.values(data.average_roi),
          backgroundColor: "#34d399",
          borderRadius: {
            topLeft: 8,
            topRight: 8,
            bottomLeft: 0,
            bottomRight: 0,
          },
          borderSkipped: "bottom",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: axisStyle,
        y: axisStyle,
      },
    },
  });

  investmentChart = new Chart(document.getElementById("investmentChart"), {
    type: "doughnut",
    data: {
      labels: Object.keys(data.investment_label_no),
      datasets: [
        {
          data: Object.values(data.investment_label_no),
          backgroundColor: ["#2563eb", "#f59e0b"],
          borderWidth: 3,
          borderColor: "#fff",
        },
      ],
    },
    options: { responsive: true },
  });

  marketTierChart = new Chart(document.getElementById("marketTierChart"), {
    type: "bar",
    data: {
      labels: Object.keys(data.market_tier_no),
      datasets: [
        {
          data: Object.values(data.market_tier_no),
          backgroundColor: "#a78bfa",
          borderRadius: {
            topLeft: 8,
            topRight: 8,
            bottomLeft: 0,
            bottomRight: 0,
          },
          borderSkipped: "bottom",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: axisStyle,
        y: axisStyle,
      },
    },
  });
}

document.getElementById("applyFilter").addEventListener("click", async () => {
  const state = document.getElementById("stateSelect").value;
  const data = await fetchMarketData(state);
  if (data) {
    updateCards(data);
    renderCharts(data);
  }
});

(async function () {
  const defaultState = "Texas";
  const data = await fetchMarketData(defaultState);
  if (data) {
    updateCards(data);
    renderCharts(data);
  }
})();
