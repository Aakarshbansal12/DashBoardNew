import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { axiosInstance } from "../Config";

const BookingApexChart = () => {
    const [chartData, setChartData] = useState({
        options: {
            chart: {
                id: "monthly-bookings-pie-chart",
                toolbar: {
                    show: true,
                    tools: {
                        download: true, // enable download button
                        selection: false,
                        zoom: true,
                        zoomin: false,
                        zoomout: false,
                        pan: false,
                        reset: false,
                    },
                },
            },
            labels: [], // labels for each slice
            title: { text: "Monthly Bookings", align: "left" },
            legend: { position: "bottom" },
        },
        series: [], // values for each slice
    });

    useEffect(() => {
        fetchChartData();
    }, []);

    const fetchChartData = async () => {
        try {
            const res = await axiosInstance.get("/bookingApexChart");
            console.log("Booking API DATA:", res.data);

            const { months, counts } = res.data;

            // Convert "YYYY-MM" to short month names for labels
            const monthNames = months.map((m) => {
                const [year, month] = m.split("-");
                return new Date(year, parseInt(month) - 1).toLocaleString("default", {
                    month: "short",
                });
            });

            setChartData({
                options: { ...chartData.options, labels: monthNames },
                series: counts,
            });
        } catch (error) {
            console.error("Error fetching booking apex chart data:", error);
        }
    };

    return (
        <div>
            <Chart
                options={chartData.options}
                series={chartData.series}
                type="pie"
                height={320}
                width="100%"
            />
        </div>
    );
};

export default BookingApexChart;
