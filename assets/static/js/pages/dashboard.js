fetch("./data.json")
  .then(res => res.json())
  .then(data => {

    // 🔥 MAIN BAR CHART (Food Categories)
    var optionsProfileVisit = {
      chart: {
        type: "bar",
        height: 300,
      },
      dataLabels: {
        enabled: false,
      },
      series: [
        {
          name: "Orders",
          data: data.ordersData   // ✅ from JSON
        },
      ],
      xaxis: {
        categories: data.categories  // ✅ from JSON
      },
      colors: "#435ebe",
    }

    var chartProfileVisit = new ApexCharts(
      document.querySelector("#chart-profile-visit"),
      optionsProfileVisit
    )

    chartProfileVisit.render()


    // 🔥 ORDERS OVERVIEW (SMALL GRAPHS)
    const locations = data.overview

    function createMiniChart(selector, chartData, color) {
      var options = {
        series: [
          {
            data: chartData
          }
        ],
        chart: {
          height: 80,
          type: "area",
          toolbar: { show: false },
        },
        colors: [color],
        stroke: { width: 2 },
        grid: { show: false },
        dataLabels: { enabled: false },
        xaxis: {
          labels: { show: false },
          axisBorder: { show: false },
          axisTicks: { show: false },
        },
        yaxis: {
          labels: { show: false },
        }
      }

      var chart = new ApexCharts(document.querySelector(selector), options)
      chart.render()
    }

    const container = document.getElementById("orders-container");

data.recentOrders.forEach(order => {
  const div = document.createElement("div");

  div.className = "recent-message d-flex px-4 py-3";

  div.innerHTML = `
    <div class="avatar avatar-lg">
      <img src="${order.image}">
    </div>
    <div class="name ms-4">
      <h5 class="mb-1">${order.name}</h5>
      <h6 class="text-muted mb-0 ${ 
        order.status === "Delivered" ? "text-success" :
        order.status === "Preparing" ? "text-warning" :
        "text-danger"
      }">
        ${order.status}
      </h6>
    </div>
  `;

  container.appendChild(div);
})

    // 👉 call charts
    createMiniChart("#chart-europe", locations[0].data, "#5350e9")
    createMiniChart("#chart-america", locations[1].data, "#008b75")
    createMiniChart("#chart-india", locations[2].data, "#ffc434")

  })