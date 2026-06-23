import { useEffect, useState } from "react"

function Debounce() {
    const [value, setValue] = useState('')
    const [debounceValue, setDebounceValue] = useState('')

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceValue(value)
        }, 1000);

        return () => clearInterval(timer);
    }, [value]);



    return (
        <div>
            <input value={value} type="text" onChange={(e) => setValue(e.target.value)} className="bg-white text-black border-2 border-red-900" />
            <h3>input :{value}</h3>
            <h3>debouce value :{debounceValue}</h3>
        </div>
    )
}

export default Debounce