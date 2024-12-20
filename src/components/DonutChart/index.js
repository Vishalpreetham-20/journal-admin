import { jsx as _jsx } from "react/jsx-runtime";
import Chart from "@/components/Base/Chart";
import { getColor } from "@/utils/colors";
import { selectColorScheme } from "@/stores/colorSchemeSlice";
import { selectDarkMode } from "@/stores/darkModeSlice";
import { useAppSelector } from "@/stores/hooks";
import { useMemo } from "react";
function Main(props) {
    const colorScheme = useAppSelector(selectColorScheme);
    const darkMode = useAppSelector(selectDarkMode);
    const chartData = [15, 10, 65];
    const chartColors = () => [
        getColor("pending", 0.9),
        getColor("warning", 0.9),
        getColor("primary", 0.9),
    ];
    const data = useMemo(() => {
        return {
            labels: ["Html", "Vuejs", "Laravel"],
            datasets: [
                {
                    data: chartData,
                    backgroundColor: colorScheme ? chartColors() : "",
                    hoverBackgroundColor: colorScheme ? chartColors() : "",
                    borderWidth: 5,
                    borderColor: darkMode ? getColor("darkmode.700") : getColor("white"),
                },
            ],
        };
    }, [colorScheme, darkMode]);
    const options = useMemo(() => {
        return {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: getColor("slate.500", 0.8),
                    },
                },
            },
            cutout: "80%",
        };
    }, [colorScheme, darkMode]);
    return (_jsx(Chart, { type: "doughnut", width: props.width, height: props.height, data: data, options: options, className: props.className }));
}
Main.defaultProps = {
    width: "auto",
    height: "auto",
    className: "",
};
export default Main;
