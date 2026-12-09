// DEV
'use client'

import { useState } from "react"
import TravelScene from "@/components/Travel/TravelScene"

export default function TravelPreview() {
    const [run, setRun] = useState(0)
    const [from, setFrom] = useState(1)
    const [result, setResult] = useState<string>()
    const to = from + 1
    return (
        <>
            {result === undefined
                ? <TravelScene key={run} from={from} to={to} onArrive={(file, error) => setResult(error ? `load failed: ${error.message}` : file ? `loaded island ${to} ver ${file.ver}` : `island ${to}: no saved json (code map)`)} />
                : <div style={{ padding: 'calc(var(--safe-top, 0px) + 16px) 16px', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
                    <p>{result}</p>
                    <label>from island <select value={from} onChange={e => setFrom(Number(e.target.value))}>{[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} → {n + 1}</option>)}</select></label>
                    <button onClick={() => { setResult(undefined); setRun(r => r + 1) }}>play again</button>
                </div>}
        </>
    )
}
// /Dev/Travel: plays TravelScene from island N to N + 1 and shows what the
// load returned, with a picker to try another pair. Not wired into the
// islands yet
