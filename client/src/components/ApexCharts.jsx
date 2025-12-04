import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { axiosInstance } from "./Config";

const ApexCharts = () => {
    const [chartData, setChartData] = useState({
        options: {
            chart: { id: "monthly-users-chart" },
            xaxis: { categories: [] },
            yaxis: {
                min: 0,                
                tickAmount: undefined, 
                forceNiceScale: true,  
                labels: {
                    formatter: (val) => Math.round(val), 
                },
            },
            title: { text: "Monthly Users Added", align: "left" },
        },
        series: [{ name: "Users Added", data: [] }],
    });



    useEffect(() => {
        fetchChartData();
    }, []);

    const fetchChartData = async () => {
        try {
            const res = await axiosInstance.get("/userApexChart");
            console.log("API DATA:", res.data);

            const { months, counts } = res.data;

            // Convert "YYYY-MM" to "Jan", "Feb", etc.
            const monthNames = months.map((m) => {
                const [year, month] = m.split("-");
                return new Date(year, parseInt(month) - 1).toLocaleString("default", {
                    month: "short",
                });
            });

            setChartData((prev) => ({
                ...prev,
                options: { ...prev.options, xaxis: { categories: monthNames } },
                series: [{ name: "Users Added", data: counts }],
            }));
        } catch (error) {
            console.error("Error fetching apex chart data:", error);
        }
    };


    return (
        <div>
            <Chart
                options={chartData.options}
                series={chartData.series}
                type="bar"
                height={320}
                width="100%"
            />
        </div>
    );
};

export default ApexCharts;
