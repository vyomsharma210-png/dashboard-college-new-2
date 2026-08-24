/* =====================================================
   eSIM ANALYTICS DASHBOARD
   ===================================================== */


let charts = {};


/* =====================================================
   REVENUE CHART
   ===================================================== */

const revenueCanvas =
    document
        .getElementById("revenueChart");


charts.revenue =
    new Chart(
        revenueCanvas,
        {

            type: "line",

            data: {

                labels: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec"
                ],

                datasets: [

                    {

                        label: "Revenue",

                        data: [
                            2.1,
                            2.4,
                            2.7,
                            3.1,
                            3.3,
                            3.6,
                            4.0,
                            4.2,
                            4.5,
                            4.7,
                            5.0,
                            5.4
                        ],

                        borderColor:
                            "#2563eb",

                        backgroundColor:
                            "rgba(37,99,235,.08)",

                        fill: true,

                        tension: .4,

                        pointRadius: 3

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        grid: {
                            color: "#eef0f4"
                        },

                        ticks: {

                            callback:
                                function(value) {

                                    return "₹"
                                        + value
                                        + "L";

                                }

                        }

                    },

                    x: {

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }
    );


/* =====================================================
   SIM TYPE CHART
   ===================================================== */

const simCanvas =
    document
        .getElementById("simChart");


charts.sim =
    new Chart(
        simCanvas,
        {

            type: "doughnut",

            data: {

                labels: [
                    "eSIM",
                    "Plastic SIM"
                ],

                datasets: [

                    {

                        data: [
                            72,
                            28
                        ],

                        backgroundColor: [
                            "#2563eb",
                            "#7c3aed"
                        ],

                        borderWidth: 0

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                cutout: "70%",

                plugins: {

                    legend: {

                        position:
                            "bottom"

                    }

                }

            }

        }
    );


/* =====================================================
   DESTINATION CHART
   ===================================================== */

const destinationCanvas =
    document
        .getElementById(
            "destinationChart"
        );


charts.destination =
    new Chart(
        destinationCanvas,
        {

            type: "bar",

            data: {

                labels: [
                    "Japan",
                    "Singapore",
                    "USA",
                    "UK",
                    "Australia",
                    "France"
                ],

                datasets: [

                    {

                        label: "Orders",

                        data: [
                            1840,
                            1580,
                            1370,
                            1120,
                            890,
                            760
                        ],

                        backgroundColor:
                            "#2563eb",

                        borderRadius: 5

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        grid: {
                            color: "#eef0f4"
                        }

                    },

                    x: {

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }
    );


/* =====================================================
   VALIDITY CHART
   ===================================================== */

const validityCanvas =
    document
        .getElementById(
            "validityChart"
        );


charts.validity =
    new Chart(
        validityCanvas,
        {

            type: "bar",

            data: {

                labels: [
                    "1-5 Days",
                    "7 Days",
                    "10 Days",
                    "15 Days",
                    "20 Days",
                    "30 Days"
                ],

                datasets: [

                    {

                        label:
                            "Products",

                        data: [
                            145,
                            386,
                            194,
                            318,
                            127,
                            230
                        ],

                        backgroundColor:
                            "#7c3aed",

                        borderRadius: 5

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        grid: {
                            color: "#eef0f4"
                        }

                    },

                    x: {

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }
    );


/* =====================================================
   DATA PACKAGE CHART
   ===================================================== */

const dataCanvas =
    document
        .getElementById(
            "dataChart"
        );


charts.data =
    new Chart(
        dataCanvas,
        {

            type: "polarArea",

            data: {

                labels: [
                    "500 MB",
                    "1 GB",
                    "2 GB",
                    "5 GB",
                    "10 GB",
                    "20 GB",
                    "Unlimited"
                ],

                datasets: [

                    {

                        data: [
                            80,
                            320,
                            390,
                            280,
                            170,
                            100,
                            60
                        ],

                        backgroundColor: [

                            "rgba(37,99,235,.75)",

                            "rgba(79,70,229,.75)",

                            "rgba(124,58,237,.75)",

                            "rgba(147,51,234,.75)",

                            "rgba(168,85,247,.75)",

                            "rgba(192,132,252,.75)",

                            "rgba(5,150,105,.75)"

                        ],

                        borderWidth: 0

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {

                        position:
                            "bottom"

                    }

                }

            }

        }
    );


/* =====================================================
   PRICE CHART
   ===================================================== */

const priceCanvas =
    document
        .getElementById(
            "priceChart"
        );


charts.price =
    new Chart(
        priceCanvas,
        {

            type: "line",

            data: {

                labels: [
                    "₹0-500",
                    "₹500-750",
                    "₹750-1000",
                    "₹1000-1500",
                    "₹1500-2000",
                    "₹2000+"
                ],

                datasets: [

                    {

                        label:
                            "Products",

                        data: [
                            280,
                            460,
                            310,
                            210,
                            95,
                            45
                        ],

                        borderColor:
                            "#059669",

                        backgroundColor:
                            "rgba(5,150,105,.08)",

                        fill: true,

                        tension: .4,

                        pointRadius: 4

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        grid: {
                            color: "#eef0f4"
                        }

                    },

                    x: {

                        grid: {
                            display: false
                        }

                    }

                }

            }

        }
    );


/* =====================================================
   CHANGE REVENUE / ORDER CHART
   ===================================================== */

function changeChart(type, button) {


    document
        .querySelectorAll(".tab")
        .forEach(
            btn =>
                btn.classList
                    .remove("active")
        );


    button.classList.add("active");


    if(type === "orders") {

        charts.revenue
            .data
            .datasets[0]
            .data = [

                320,
                410,
                480,
                520,
                610,
                670,
                720,
                760,
                810,
                860,
                920,
                980

            ];


        charts.revenue
            .data
            .datasets[0]
            .label =
            "Orders";


    }

    else {

        charts.revenue
            .data
            .datasets[0]
            .data = [

                2.1,
                2.4,
                2.7,
                3.1,
                3.3,
                3.6,
                4.0,
                4.2,
                4.5,
                4.7,
                5.0,
                5.4

            ];


        charts.revenue
            .data
            .datasets[0]
            .label =
            "Revenue";

    }


    charts.revenue.update();

}


/* =====================================================
   PRODUCT SEARCH
   ===================================================== */

function searchProducts() {

    const input =
        document
            .getElementById(
                "productSearch"
            )
            .value
            .toLowerCase();


    const rows =
        document
            .querySelectorAll(
                "#productTable tbody tr"
            );


    rows.forEach(
        row => {

            const text =
                row
                    .textContent
                    .toLowerCase();


            if(
                text.includes(input)
            ) {

                row.style.display =
                    "";

            }

            else {

                row.style.display =
                    "none";

            }

        }
    );

}


/* =====================================================
   FILTER DATA
   ===================================================== */

function filterData(
    range,
    button
) {

    document
        .querySelectorAll(
            ".filter"
        )
        .forEach(
            btn =>
                btn.classList
                    .remove("active")
        );


    button.classList
        .add("active");


    if(range === "7") {

        document
            .getElementById(
                "totalOrders"
            )
            .textContent =
            "284";

        document
            .getElementById(
                "totalRevenue"
            )
            .textContent =
            "₹1.64L";

        document
            .getElementById(
                "averageOrder"
            )
            .textContent =
            "₹577";

    }


    else if(range === "30") {

        document
            .getElementById(
                "totalOrders"
            )
            .textContent =
            "1,284";

        document
            .getElementById(
                "totalRevenue"
            )
            .textContent =
            "₹7.42L";

        document
            .getElementById(
                "averageOrder"
            )
            .textContent =
            "₹578";

    }


    else if(range === "90") {

        document
            .getElementById(
                "totalOrders"
            )
            .textContent =
            "3,612";

        document
            .getElementById(
                "totalRevenue"
            )
            .textContent =
            "₹20.8L";

        document
            .getElementById(
                "averageOrder"
            )
            .textContent =
            "₹576";

    }


    else {

        document
            .getElementById(
                "totalOrders"
            )
            .textContent =
            "8,420";

        document
            .getElementById(
                "totalRevenue"
            )
            .textContent =
            "₹48.6L";

        document
            .getElementById(
                "averageOrder"
            )
            .textContent =
            "₹577";

    }

}


/* =====================================================
   DARK MODE
   ===================================================== */

function toggleTheme() {

    document
        .body
        .classList
        .toggle("dark");

}


/* =====================================================
   REFRESH
   ===================================================== */

function refreshDashboard() {

    const button =
        event.target;


    button.textContent =
        "Refreshing...";


    setTimeout(
        () => {

            button.textContent =
                "✓ Updated";

            setTimeout(
                () => {

                    button.textContent =
                        "↻ Refresh";

                },
                1500
            );

        },
        800
    );

}


/* =====================================================
   DATE MODAL
   ===================================================== */

function openDatePicker() {

    document
        .getElementById(
            "dateModal"
        )
        .classList
        .add("show");

}


function closeDatePicker() {

    document
        .getElementById(
            "dateModal"
        )
        .classList
        .remove("show");

}


function applyDate() {

    const start =
        document
            .getElementById(
                "startDate"
            )
            .value;


    const end =
        document
            .getElementById(
                "endDate"
            )
            .value;


    if(!start || !end) {

        alert(
            "Please select both dates."
        );

        return;

    }


    closeDatePicker();

}


/* =====================================================
   CSV EXPORT
   ===================================================== */

function exportCSV() {

    const data = [

        [
            "Product ID",
            "Product Name",
            "SIM Mode",
            "Data Limit",
            "Validity",
            "Amount",
            "Destination"
        ],

        [
            "1001",
            "eSIM - Singapore, Malaysia - 1 GB/Day For 5 Days",
            "eSIM",
            "1 GB",
            "5",
            "507.63",
            "SGP,MYS"
        ],

        [
            "1002",
            "Plastic SIM - HongKong, Macau - 1 GB/Day For 7 Days",
            "Plastic SIM",
            "1 GB",
            "7",
            "507.63",
            "HKG,MAC"
        ],

        [
            "1004",
            "eSIM - Japan - 1 GB/Day For 7 Days",
            "eSIM",
            "1 GB",
            "7",
            "507.63",
            "JPN"
        ],

        [
            "1008",
            "eSIM - Vietnam - 5 GB/Day For 20 Days",
            "eSIM",
            "5 GB",
            "20",
            "507.63",
            "VNM"
        ]

    ];


    let csv = "";


    data.forEach(
        row => {

            csv +=
                row
                    .map(
                        item =>
                            `"${item}"`
                    )
                    .join(",")
                + "\n";

        }
    );


    const blob =
        new Blob(
            [csv],
            {
                type:
                    "text/csv"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href = url;

    link.download =
        "esim_products.csv";


    link.click();


    URL.revokeObjectURL(url);

}