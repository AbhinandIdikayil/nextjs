import { useRef, useState } from "react"

type Item = {
    id: number;
    value: string;
};
type DragRef = {
    card: Item,
    fromBox: string
}
const box: Record<string, Item[]> = {
    'box1': [
        { id: 1, value: "v1.1" }
    ],
    'box2': [
        { id: 2, value: 'v2.1' },
        { id: 3, value: 'v2.2' }
    ]
}

function Drag() {
    const [cards, setCards] = useState(box)
    const ref = useRef<null | DragRef>(null)
    const onDrop = (box: string) => {
        if (!ref.current) return;
        const { card, fromBox } = ref.current;
        if(box === fromBox) return
        setCards((prev) => {
            return {
                ...prev,
                [fromBox]: prev[fromBox]?.filter((obj) => obj.id !== card.id),
                [box]: [...prev[box], card]
            }
        })
    }

    const onDrag = (card: Item, fromBox: string) => {
        ref.current = { card, fromBox }
    }

    return (
        <div className="flex justify-center gap-20">
            {
                Object.keys(cards).map((bx: string, index) => {
                    const values = cards?.[bx]
                    return (
                        <div
                            onDrop={() => onDrop(bx)}
                            onDragOver={(e) => e.preventDefault()}  
                            key={index} className="w-full border flex flex-col gap-3 p-3">
                            {
                                values?.map((obj: Item) => (
                                    <div
                                        key={obj.id}
                                        onDrag={() => onDrag(obj, bx)}
                                        draggable
                                        className="text-center border rounded-2xl">
                                        {obj?.value}
                                    </div>
                                ))
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Drag