import React, { useEffect, useState } from 'react'

function DebounceApi() {
    const [input, setInput] = useState('');
    const [users, setUsers] = useState<any[]>([]);

    useEffect(() => {
        if(input?.trim()?.length == 0){
            return;
        }
        const timer = setTimeout(async () => {
            const res = await fetch(`https://dummyjson.com/users/search?q=${input}`);
            const data = await res.json();
            setUsers(data?.users)
        }, 1000);
        return () => clearTimeout(timer);
    }, [input]);


    return (
        <div>

            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className='bg-white text-black' />
            <ul>
                {
                    users?.length && users?.map(obj => (
                        <li> {obj?.firstName + obj?.lastName} </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default DebounceApi