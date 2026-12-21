import { CreditCard, TrendingUp } from "lucide-react";
import { useState } from "react";
import InvestmentAnalysis from "./InvestmentAnalysis";
import AnaliseInvestimento from "./AnaliseInvestimento";

function Simulators(){
    const [selected, setSelected] = useState<string>("");

    const [data, setData] = useState<AnaliseInvestimento>({
        PV: 0,
        n: 0,
        i: 0,
        fArr: [],
    })

    return <>
        <div className="p-8 space-y-10 w-full h-screen">
            <div className="items-center justify-between pr-2">
                <h1 className="text-3xl font-bold mb-2  text-zinc-900 dark:text-zinc-100">
                    Simuladores
                </h1>
                <h2 className="text-neutral-500 dark:text-neutral-400">
                    Simule diversos tipos de investimentos.
                </h2>
                </div>
            <div className="flex-1 flex-col gap-5 h-full">
                {/* Opções de Investimentos */}
                <div className="flex gap-3">
                    <button onClick={() => setSelected("VPL")} type="button" className={`shadow-sm p-5 pl-2 justify-start h-20 w-1/2 cursor-pointer flex gap-2 items-center border hover:bg-green-200/50 dark:hover:bg-green-800/50 transition-all bg-neutral-50 dark:bg-[#1f1f1f] ${selected != "VPL" ? "border-neutral-200 dark:border-[#2e2e2e]" : "border-green-500" }  rounded-lg`}>
                        <TrendingUp className="w-20 h-full text-emerald-500"/>
                        <div>
                            <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Análise de Investimentos (Fluxo de Caixa)</h1>
                            <h2 className="text-sm text-neutral-500 dark:text-neutral-400">VPL, TIR e Payback de projetos e troca de equipamentos.</h2>
                        </div>
                    </button>
                    <button onClick={() => setSelected("CAE")} type="button" className={`shadow-sm p-5 pl-2 justify-start h-20 w-1/2 cursor-pointer flex gap-2 items-center border hover:bg-green-200/50 dark:hover:bg-green-800/50 transition-all bg-neutral-50 dark:bg-[#1f1f1f] ${selected != "CAE" ? "border-neutral-200 dark:border-[#2e2e2e]" : "border-green-500" }  rounded-lg`}>
                        <CreditCard className="w-20 h-full text-emerald-500"/>
                        <div>
                            <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Custo Anual Equivalente (CAE)</h1>
                            <h2 className="text-sm text-neutral-500 dark:text-neutral-400">Comparação dos custos entre alternativas com vidas úteis diferentes.</h2>
                        </div>
                    </button>
                </div>

                {/* Simulador de Investimentos */}
                {selected == "VPL" ? <InvestmentAnalysis data={data} setData={setData}/> : ""}
                
                
            </div>
        </div>
    </>
}

export default Simulators;