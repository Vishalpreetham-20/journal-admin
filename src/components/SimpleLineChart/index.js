import { jsx as _jsx } from "react/jsx-runtime";
import Chart from "@/components/Base/Chart";
import { getColor } from "@/utils/colors";
import { randomNumbers } from "@/utils/helper";
import { selectColorScheme } from "@/stores/colorSchemeSlice";
import { useAppSelector } from "@/stores/hooks";
import { useMemo } from "react";
function Main(props) {
    const colorScheme = useAppSelector(selectColorScheme);
    const data = useMemo(() => {
        return {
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
                "Dec",
            ],
            datasets: [
                {
                    label: "# of Votes",
                    data: randomNumbers(0, 5, 12),
                    borderWidth: 2,
                    borderColor: colorScheme && props.lineColor.length
                        ? props.lineColor
                        : getColor("primary", 0.8),
                    backgroundColor: "transparent",
                    pointBorderColor: "transparent",
                    tension: 0.4,
                },
            ],
        };
    }, [colorScheme]);
    const options = useMemo(() => {
        return {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                },
            },
            scales: {
                x: {
                    ticks: {
                        display: false,
                    },
                    grid: {
                        display: false,
                    },
                    border: {
                        display: false,
                    },
                },
                y: {
                    ticks: {
                        display: false,
                    },
                    grid: {
                        display: false,
                    },
                    border: {
                        display: false,
                    },
                },
            },
        };
    }, [colorScheme]);
    return (_jsx(Chart, { type: "line", width: props.width, height: props.height, data: data, options: options, className: props.className }));
}
Main.defaultProps = {
    width: "auto",
    height: "auto",
    lineColor: "",
    className: "",
};
export default Main;
