import F from "@/components/layout/Simulators/F";
import Result from "@/components/layout/Simulators/Result";

export const calculateVPL = (tax: number, flux: F[], PV: number): Result => {
    let totalDespesas = 0, totalReceitas = 0;

    for(const f of flux){
        const type = f.type
        
        if(type == "Despesa") totalDespesas += f.value / (1+tax)**f.initialMonth
        if(type == "Receita") totalReceitas += f.value / (1+tax)**f.initialMonth
    }

    const title = "VPL (Valor Presente Líquido)"
    const res = -PV - totalDespesas + totalReceitas;
    const success = res > 0 ? 1 : 0
    const text = success ? `+R$${res.toFixed(2).toString().replace(".", ",")}` : `-R$${res.toFixed(2).toString().replace(".", ",").replace("-","")}`;
    const viable = success ? `VIÁVEL (VPL > 0)` : "NÃO VIÁVEL (VPL < 0)"
    
    return {
        title,
        res,
        text,
        success,
        viable
    };
}

export const calculateTIR = (flux: F[], PV: number, i: number): Result => {
    let a = -0.99;
    let b = 100;

    let valueA = calculateVPL(a/100, flux, PV).res;
    let valueB = calculateVPL(b/100, flux, PV).res;

    let iter = 0;
    while(valueA * valueB > 0 && iter < 50){
        b = b * 2;
        valueB = calculateVPL(b/100, flux, PV).res
        iter++;
    }

    if(valueA * valueB > 0){
        return {
            title: "TIR (Taxa Interna de Retorno)",
            res: NaN,
            text: "N/A",
            viable: "Sem TIR real",
            success: 0,
        };
    }

    let c = (b+a) / 2;
    let valueC = calculateVPL(c/100, flux, PV).res;
    iter = 0;
    while(Math.abs(valueC) > 1e-5 && iter < 200){
        if(valueC * valueA > 0){
            a = c;
        }else if(valueC * valueB > 0){
            b = c;
        }
        
        valueA = calculateVPL(a/100, flux, PV).res;
        valueB = calculateVPL(b/100, flux, PV).res;
        
        c = (b + a) / 2
        valueC = calculateVPL(c/100, flux, PV).res;

        iter++;
    }
    return {
        title:"TIR (Taxa Interna de Retorno)",
        res:c,
        text: `${c.toFixed(2).toString().replace(".",",")}%a.m.`,
        viable: `TMA: ${(i).toFixed(2).toString().replace(".",",")}% (${i < c ? "Viável" : "Não viável"})`
    }        
}

export const calculateCAE = (vpl: Result, i: number, n: number): Result => {
    const PV = vpl.res;
    const anualTax = Math.pow((1+i), 12) - 1;
    const anualN = n / 12;

    const CAE = anualTax == 0 ? PV / anualN : PV * (Math.pow(1+anualTax, anualN) * anualTax)  / (Math.pow(1+anualTax, anualN) - 1);
    const success = CAE > 0 ? 1 : 0;
    const viable = success ? `VIÁVEL (CAE > 0)` : "NÃO VIÁVEL (CAE < 0)";
    const text = success ? `+R$${CAE.toFixed(2).toString().replace(".", ",")}/ano` : `-R$${CAE.toFixed(2).toString().replace(".", ",").replace("-","")}/ano`;

    return {
        title: "CAE (Custo Anual Equivalente)",
        res: CAE,
        success,
        viable,
        text
    }
}

export const parseDecimalInput = (raw: string): number => {
    const normalized = raw.trim().replace(",",".");
    if(normalized === "" || normalized == "-" || normalized === "."){
        return 0;
    }

    const parsed = Number(normalized);
    return Number.isNaN(parsed) ? 0 : parsed;
}

export const calculateFlux = (fArr: F[]): F[] => {
    const group: F[] = []

    for(let i = 0; i < fArr.length;i++) {
        const f = fArr[i]
        if(!f.finalMonth) {
            group.push(f)
        }else if(f.finalMonth){
            for(let l = 0;l < f.finalMonth + 1 - f.initialMonth;l++){
                const newF: F = {
                    type: f.type,
                    value: f.value,
                    initialMonth: l + f.initialMonth,
                }
                group.push(newF);
            }
        }
    }
    
    return group
}
