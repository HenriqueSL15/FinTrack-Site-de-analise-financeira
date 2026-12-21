import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

type Props = {
  labels: string[];
  income: number[];
  expense: number[];
};

export function CashFlowBarChart({ labels, income, expense }: Props) {
  const maxAbs = Math.max(
    ...income.map((v) => Math.abs(v)), 
    ...expense.map((v) => Math.abs(v)), 
    1)

  const data = {
    labels,
    datasets: [
      {
        label: "Receitas",
        data: income,
        backgroundColor: "#16a34a",
        borderRadius: 4,
      },
      {
        label: "Despesas",
        data: expense,
        backgroundColor: "#dc2626",
        borderRadius: 4
      }
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { 
        stacked: true,
        grid: { display: false } },
      y: {
        stacked: true,
        min: -maxAbs,
        max: maxAbs,
        grid: {
          color: "#e5e7eb",
          lineWidth: (ctx) => (ctx.tick?.value === 0 ? 2 : 1),
        },
      },
    },
  };

  return (
    <div className="h-56 w-full">
      <Bar data={data} options={options} />
    </div>
  );
}