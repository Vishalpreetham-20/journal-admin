import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
const LineChart = ({ data, labels, header }) => {
    const chartRef = useRef(null);
    const chartInstance = useRef();
    useEffect(() => {
        if (chartRef.current) {
            chartInstance.current = new Chart(chartRef.current, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [
                        {
                            label: header,
                            data: data,
                            borderColor: 'rgb(0, 0, 255)',
                            borderWidth: 1,
                        },
                    ],
                },
                options: {
                    animations: {
                        tension: {
                            duration: 1000,
                            easing: 'linear',
                            from: 1,
                            to: 0,
                            loop: true
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                        },
                    },
                },
            });
        }
        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [data, labels]);
    return _jsx("canvas", { ref: chartRef });
};
export default LineChart;
