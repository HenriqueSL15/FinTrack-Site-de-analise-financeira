import Result from "./Result"

function ResultBox({res}:{ res: Result}){
    return <div className="border dark:border-[#2e2e2e] p-2 rounded-lg flex flex-col pl-4 gap-2">
                <p className="text-neutral-500 dark:text-neutral-400">{res.title}</p> 
                <p className={`${res?.success == 1 ? "text-emerald-300" : res?.success == 0 ? "text-red-600" : "text-neutral-500 dark:text-neutral-400"} text-xl font-semibold`}>{res.text}</p>
                <p className={`${res?.success == 1 ? "text-emerald-900 bg-emerald-300 w-32 px-2" : res?.success == 0 ?  "text-red-900 bg-red-300 w-40 px-2" : "text-neutral-500 dark:text-neutral-400"} rounded-full text-sm py-1 font-semibold`}>{res?.viable}</p>
            </div>  
}

export default ResultBox