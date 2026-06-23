"use client";

import { Star as LucideStar } from 'lucide-react'
import React, { useState } from 'react'

function RateStar() {
    const [arr, setArray] = useState(
        Array.from({ length: 5 }, () => ({ value: false }))
    );
    console.log(arr)
    const onClick = (i: number) => {
        setArray(prev => {

            if (prev.find((obj, index) => index == i && obj.value == true)) {
                return prev.map((obj, index) => ({
                    ...obj,
                    value: false,
                }))
            }

            return prev.map((obj, index) => ({
                ...obj,
                value: index <= i,
            }))
        }

        );
    };
    return (
        <div className='display flex gap-2'>
            {
                arr.map((obj, i) => (
                    <LucideStar key={i} className={`${obj?.value ? 'text-amber-400 fill-amber-400' : ''}`} onClick={() => onClick(i)} />
                ))
            }
        </div>
    )
}

export default RateStar