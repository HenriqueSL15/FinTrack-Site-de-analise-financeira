import {
    calculateCAE,
  calculateFlux,
  calculateTIR,
  calculateVPL,
  parseDecimalInput,
} from "@/utils/simulatorUtils";
import { getChartLabels, getChartValues } from "@/utils/chartDataUtils";
import type F from "@/components/layout/Simulators/F";

describe("simulatorUtils", () => {
    describe("parseDecimalInput", () => {
        it("converte vírgula, ponto, vazios e inválidos", () => {
            expect(parseDecimalInput("1500,50")).toBe(1500.5);
            expect(parseDecimalInput("1500.50")).toBe(1500.5);
            expect(parseDecimalInput("")).toBe(0);
            expect(parseDecimalInput("-")).toBe(0);
            expect(parseDecimalInput(".")).toBe(0);
            expect(parseDecimalInput("abc")).toBe(0);
        });
    });

    describe("calculateCAE", () => {
        it("calcula CAE com taxa mensal positiva e com taxa zero", () => {
            const vplMock = { title: "VPL", res: -1494.965109, text: "-R$1494,97", success: 0 };
            const cae = calculateCAE(vplMock, 0.0105, 4);
            expect(cae.res).toBeCloseTo(-4878.6, 1);
            expect(cae.success).toBe(0);

            const caeZero = calculateCAE({ title: "VPL", res: 1200, text: "+R$1200,00", success: 1 }, 0, 12);
            expect(caeZero.res).toBeCloseTo(1200, 2);
            expect(caeZero.success).toBe(1);
        });
    });

    describe("calculateFlux", () => {
        it("mantém fluxos pontuais e expande intervalos inclusivos", () => {
            const input: F[] = [
            { type: "Receita", value: 800, initialMonth: 1 },
            { type: "Despesa", value: 300, initialMonth: 2, finalMonth: 4 },
            ];

            const expanded = calculateFlux(input);
            expect(expanded).toHaveLength(4);
            expect(expanded.map((f) => f.initialMonth)).toEqual([1, 2, 3, 4]);
            expect(expanded.every((f) => f.value === 800 || f.value === 300)).toBe(true);
        });
    });

    describe("calculateVPL", () => {
        it("calcula VPL viável e inviável", () => {
            const flux: F[] = [
            { type: "Receita", value: 1000, initialMonth: 1 },
            { type: "Despesa", value: 200, initialMonth: 1 },
            ];

            const viable = calculateVPL(0.1, flux, 500);
            expect(viable.success).toBe(1);
            expect(viable.res).toBeGreaterThan(0);

            const notViable = calculateVPL(0.1, flux, 5000);
            expect(notViable.success).toBe(0);
            expect(notViable.res).toBeLessThan(0);
        });
    });

    describe("calculateTIR", () => {
        it("converge para cenário positivo e para cenário negativo/extremo", () => {
            const positiveFlux: F[] = [{ type: "Receita", value: 1200, initialMonth: 1 }];
            const tirPos = calculateTIR(positiveFlux, 1000, 1);
            expect(tirPos.res).toBeGreaterThan(0);
            expect(tirPos.viable).toContain("Viável");

            const negativeFlux: F[] = [{ type: "Receita", value: 100, initialMonth: 1 }];
            const tirNeg = calculateTIR(negativeFlux, 1000, 5);
            expect(tirNeg.res).toBeNaN();
            expect(tirNeg.text).toBe("N/A");
            expect(tirNeg.viable).toBe("Sem TIR real");
        });
    });
});

describe("chartDataUtils (simulators)", () => {
  it("consolida PV no mês 0 e acumula receitas/despesas por mês", () => {
    const flux: F[] = [
      { type: "Receita", value: 500, initialMonth: 1 },
      { type: "Despesa", value: 200, initialMonth: 1 },
      { type: "Receita", value: 300, initialMonth: 2 },
    ];

    const [income, expense] = getChartValues(1000, flux, 2);
    expect(income).toEqual([0, 500, 300]);
    expect(expense).toEqual([-1000, -200, 0]);
    expect(getChartLabels(2)).toEqual(["Mês 0", "Mês 1", "Mês 2"]);
  });
});