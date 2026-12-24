import { Calculator, Plus } from "lucide-react";
import { useContext, useState } from "react"
import ResultBox from "./ResultBox";
import AnaliseInvestimento from "./AnaliseInvestimento";
import F from "./F";
import fType from "./FType";
import Result from "./Result";
import { CashFlowBarChart } from "./CashFlowBarChart";
import {calculateCAE, calculateFlux, calculateTIR, calculateVPL, parseDecimalInput} from "@/utils/simulatorUtils"
import { getChartValues, getChartLabels } from "@/utils/chartDataUtils";
import { toast } from "sonner";
import { AuthContext } from "@/contexts/AuthContext";
import { formatCurrencyWithoutConversion } from "@/utils/currencyUtils";

function InvestmentAnalysis({data, setData}: {data: AnaliseInvestimento, setData: React.Dispatch<React.SetStateAction<AnaliseInvestimento>>}){
    const [fData, setFData] = useState<F>({
        type: "",
        value: 0,
        initialMonth: 0,
    });

    const {user} = useContext(AuthContext)
    
    const [cae, setCAE] = useState<Result>()
    const [vpl, setVPL] = useState<Result>();
    const [tir, setTIR] = useState<Result>();

    const [pvText, setPvText] = useState<string>(String(data.PV || ""))
    const [iText, setIText] = useState<string>(String(data.i || ""))

    const [fValueText, setFValueText] = useState<string>(String(fData.value || ""))

    const [flux, setFlux] = useState<F[]>([])

    const [values, setValues] = useState<[number[], number[]]>([[], []])
    const [labels, setLabels] = useState<string[]>([]);

    const simulate = () => {
        let hasError = false;

        if(data.PV == 0){
            toast.error("Coloque um valor diferente de 0 no Valor Inicial");
            hasError = true;
        }

        if(data.n == 0){
            toast.error("Coloque um valor diferente de 0 no Prazo do Projeto");
            hasError = true;
        }

        if(hasError){
            return;
        }
        if(user){
            const vpl = calculateVPL(data.i/100, flux, data.PV, user.currency);
            setVPL(vpl);
            setTIR(calculateTIR(flux, data.PV, data.i));
            setCAE(calculateCAE(vpl, data.i/100, data.n, user.currency));
            setValues(getChartValues(data.PV, flux, data.n));
            setLabels(getChartLabels(data.n));
        } 
    }

    const addFlux = () => {
        const higher = Math.max(fData.initialMonth, fData.finalMonth || 0)
        const nextArr = [...data.fArr, fData]
        let hasError = false;
        
        if(fData.type != "Despesa" && fData.type != "Receita"){
            toast.error("Tipo de entrada está vazio!");
            hasError = true;
        }

        if(!fData.value){
            toast.error("Digite um valor para o fluxo!")
            hasError = true;
        }

        if(fData.finalMonth && fData.finalMonth < fData.initialMonth){
            toast.error("A data final é menor que a data inicial!");
            hasError = true;
        }

        if(hasError){
            return;
        }

        setData((prev) => ({...prev, fArr: nextArr, n: Math.max(higher, prev.n)}))
        setFData({
            type: "",
            value: 0,
            initialMonth: 0,
            finalMonth:undefined
        })
        setFValueText("")
        setFlux(calculateFlux(nextArr))

        toast.success("Fluxo criado com sucesso!")
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6  h-full">  
                    {/* Coluna da esquerda */}
                    <div className="flex flex-col mt-5 gap-5">
                        {/* Primeira caixa */}
                        <div className="border border-neutral-200 dark:border-[#2e2e2e] dark:bg-[#1f1f1f] rounded-lg p-5 gap flex flex-col gap-3">
                            <h1 className="text-zinc-900 dark:text-zinc-100 font-semibold text-xl mb-2">Parâmetros da Simulação</h1>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="rounded-xl flex flex-col gap-1">
                                    <label htmlFor="PV" className="ml-1">Investimento Inicial (Mês 0)</label>
                                    <input type="text" value={pvText} inputMode="decimal" id="PV" className="border border-neutral-200 dark:border-[#2e2e2e] rounded-lg p-1 pl-4" onChange={(e) => {
                                        const raw = e.target.value;

                                        if (!/^\d*([.,]\d*)?$/.test(raw)) {
                                            return;
                                        }

                                        setPvText(raw);
                                        const res = parseDecimalInput(raw);
                                        setData((prev) => ({...prev, PV: res}))
                                    }} />
                                </div>
                                <div className="rounded-xl flex flex-col gap-1">
                                    <label htmlFor="n" className="ml-1">Prazo do Projeto (meses)</label>
                                    <input type="text" value={data.n} inputMode="decimal" id="n" className="border border-neutral-200 dark:border-[#2e2e2e] rounded-lg p-1 pl-4" onChange={(e) => {
                                        const raw = e.target.value;

                                        if (!/^\d*([.,]\d*)?$/.test(raw)) {
                                            return;
                                        }

                                        const res = Number.isNaN(Number(e.target.value))
                                        setData((prev) => ({...prev, n  : res ? prev.n : Number(e.target.value)}))
                                    }} />
                                
                                </div>
                                <div className="rounded-xl flex flex-col gap-1">
                                    <label htmlFor="i" className="ml-1">Taxa Mínima de Atratividade (TMA)</label>
                                    <div className="h-auto w-auto relative">
                                        <input type="text" value={iText} inputMode="decimal" id="i" className="relative peer border border-neutral-200 dark:border-[#2e2e2e] rounded-lg p-1 pl-4 w-full" onChange={(e) => {
                                            const raw = e.target.value;

                                            if (!/^\d*([.,]\d*)?$/.test(raw)) {
                                                return;
                                            }

                                            setIText(raw);
                                            const res = parseDecimalInput(raw);
                                            setData((prev) => ({...prev, i: res}))
                                        }} />
                                        <label htmlFor="i" className="text-gray-300/50 pointer-events-none absolute right-3 top-1/10">%a.m.</label>
                                    </div>
                                    <label htmlFor="i" className="text-sm text-gray-300/50 pointer-events-none w-full">(Opcional - necessário para VPL e CAE)</label>
                                
                                </div>
                            </div>
                            

                        </div>

                        {/* Segunda caixa */}
                        <div className="border border-neutral-200 dark:border-[#2e2e2e] dark:bg-[#1f1f1f] rounded-lg p-5 gap flex flex-col gap-3">
                            <h1 className="text-zinc-900 dark:text-zinc-100 font-semibold text-xl mb-2">Adicionar fluxos de caixa</h1>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="rounded-xl flex flex-col gap-1">
                                    <label htmlFor="type" className="ml-1">Tipo</label>
                                    <select id="type" value={fData.type} inputMode="decimal" className="border border-neutral-200 dark:border-[#2e2e2e] rounded-lg p-1 pl-4" onChange={(e) => setFData((prev) => ({...prev, type: e.target.value as fType}))}> 
                                        <option value="" disabled selected>Selectione...</option>
                                        <option value="Receita">Receita</option>
                                        <option value="Despesa">Despesa</option>
                                    </select>
                                </div>
                                <div className="rounded-xl flex flex-col gap-1">
                                    <label htmlFor="fValue" className="ml-1">Valor</label>
                                    <input type="text" value={fValueText} inputMode="decimal" id="fValue" className="border border-neutral-200 dark:border-[#2e2e2e] rounded-lg p-1 pl-4" onChange={(e) => {
                                        const raw = e.target.value;

                                        if (!/^\d*([.,]\d*)?$/.test(raw)) {
                                            return;
                                        }

                                        setFValueText(raw);
                                        const res = parseDecimalInput(raw);
                                        setFData((prev) => ({...prev, value : res}))
                                    }} />
                                
                                </div>
                                <div className="rounded-xl flex flex-col gap-1">
                                    <label htmlFor="initialMonth" className="ml-1">Mês Inicial</label>
                                    <div className="h-auto w-auto relative">
                                        <input type="text" value={fData.initialMonth} id="initialMonth" className="relative peer border border-neutral-200 dark:border-[#2e2e2e] rounded-lg p-1 pl-4 w-full" onChange={(e) => {
                                           const raw = e.target.value;

                                            if (!/^\d*([.,]\d*)?$/.test(raw)) {
                                                return;
                                            }

                                            const res = Number.isNaN(Number(e.target.value))
                                            setFData((prev) => ({...prev, initialMonth  : res ? prev.initialMonth : Number(e.target.value)}))
                                        }} />
                                    </div>
                                
                                </div>
                                <div className="rounded-xl flex flex-col gap-1">
                                    <label htmlFor="finalMonth" className="ml-1">Mês final</label>
                                    <div className="h-auto w-auto relative">
                                        <input type="text" value={fData.finalMonth ?? ""} id="finalMonth" className="relative border border-neutral-200 dark:border-[#2e2e2e] rounded-lg p-1 pl-4 w-full" onChange={(e) => {
                                           const raw = e.target.value;

                                            if (!/^\d*([.,]\d*)?$/.test(raw)) {
                                                return;
                                            }

                                            const res = Number.isNaN(Number(e.target.value))
                                            setFData((prev) => ({...prev, finalMonth  : res ? prev.finalMonth : Number(e.target.value)}))
                                        }} />
                                    </div>
                                
                                </div>
                            </div>
                            <button onClick={addFlux} className="w-full border border-emerald-800 rounded-lg p-2 cursor-pointer hover:bg-emerald-400/50 transition-all font-semibold flex items-center justify-center gap-1"><Plus/> Adicionar</button>
                        </div>

                        {/* Terceira caixa */}
                        <div className="border border-neutral-200 dark:border-[#2e2e2e] dark:bg-[#1f1f1f] rounded-lg p-5 gap flex flex-col gap-3 mb-2">
                            <h1 className="text-zinc-900 dark:text-zinc-100 font-semibold text-xl mb-2">Lista dos fluxos</h1>
                            <div className="max-h-60 overflow-y-auto pr-1">
                                <table className="w-full">
                                    <tbody className="w-full h-full">
                                        <tr className="hover:bg-gray-300/10 transition-all">
                                            <th className="text-start pl-1">Investimento Inicial</th>
                                            <td className="text-start">Mês 0</td>
                                            <td className="text-start">{formatCurrencyWithoutConversion(-data.PV, user?.currency)}</td>
                                            <td className="text-center pr-1"><p className="bg-gray-600/70 p-0.5 my-1 rounded-full">Investimento</p></td>
                                        </tr>
                                        
                                        {data.fArr.map((f: F, i: number) => {
                                            const hasFinalMonth = f.finalMonth != undefined;

                                            if(!user) return;
                                            return <tr className="hover:bg-gray-300/10 transition-all border-t-1 border-gray-300/10">
                                                        <th className="text-start pl-1">Fluxo {i + 1}</th>
                                                        <td className="text-start">{hasFinalMonth ? `Mês ${f.initialMonth} a ${f.finalMonth}` : `Mês ${f.initialMonth}`}</td>
                                                        <td className="text-start">{formatCurrencyWithoutConversion(f.type == "Despesa" ? -f.value : f.value, user && user.currency)}{hasFinalMonth ? "/mês" : ""}</td>
                                                        <td className="text-center pr-1"><p className={`${f.type == "Despesa" ? "bg-red-500/70" : "bg-emerald-500/70"} rounded-full px-0.5 my-1 cursor`}>{f.type}</p> </td>
                                                    </tr>
                                        })}
                                    </tbody>
                                </table>
                            </div>
                            <button onClick={simulate} className="w-full border border-emerald-800 rounded-lg p-2 cursor-pointer hover:bg-emerald-400/50 transition-all font-semibold flex items-center justify-center gap-1"><Calculator/> Realizar Simulação</button>
                        </div>
                    </div>

                    {/* Coluna da direita */}
                    <div className="border dark:border-[#2e2e2e] dark:bg-[#1f1f1f] mt-5 p-5 rounded-lg mb-2">
                        <h2 className="text-lg font-bold text-zinc-100 mb-3">Resultados da simulação</h2>
                        <div className="grid grid-cols-2 2xl:grid-cols-3 gap-3 mb-5">
                            {vpl && <ResultBox res={vpl}/>}
                            {tir && <ResultBox res={tir}/>}
                            {cae && <ResultBox res={cae}/>}

                        </div>
                        {(vpl) && <CashFlowBarChart labels={labels} expense={values[1]} income={values[0]} />}
                    </div>

                </div>
    )
}

export default InvestmentAnalysis