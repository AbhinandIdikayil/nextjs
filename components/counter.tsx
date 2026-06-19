'use client'

import { useState, useEffect } from "react";

export function Counter() {

    const [count, setCount] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {

            console.log("count:", count);

        }, 1000);

        return () => {
            console.log('cleanup')
            clearInterval(interval);
        }

    }, []);
    return (
        <div>
            <button type="button" className="bg-blue-950 p-3" onClick={() => {
                console.log('hiihih')
                setCount(count + 1)

            }}>{count}</button>
        </div>
    )
}