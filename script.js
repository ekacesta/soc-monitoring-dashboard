// CHART KOSONG (SIAP UNTUK DATA AKTUAL & ML)
new Chart(document.getElementById("socChart"), {
  type: "line",
  data: {
    labels: [],
    datasets: [
      {
        label: "SOC Aktual",
        data: [],
        borderColor: "#16a34a",
        backgroundColor: "rgba(22,163,74,0.12)",
        fill: true,
        tension: 0.4
      },
      {
        label: "SOC Prediksi ML",
        data: [],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.12)",
        fill: true,
        tension: 0.4
      }
    ]
  },
  options: {
    plugins: {
      legend: {
        position: "bottom"
      }
    },
    scales: {
      y: {
        min: 0,
        max: 10,
        ticks: { color: "#9ca3af" }
      },
      x: {
        ticks: { color: "#9ca3af" }
      }
    }
  }
});
