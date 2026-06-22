"use client"

import { CheckCircle, X } from "lucide-react";
import { useState, createContext, useContext } from "react";

type position = 'top-left' | 'top-center' | 'top-right'
interface Toast {
    id: string,
    title: string,
    position: position
}

type addToastProp = {
    title: string
    position: position
}

interface IToastContext {
    addToast: (props: addToastProp) => void
}

const ToastContext = createContext<IToastContext | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = ({ title = 'notification message', position = 'top-center' }: { title: string, position: position }) => {
        const id = Math.floor(Math.random() * 100000).toString()
        setToasts((prev) => [{ id: id, title, position }, ...prev])
        setTimeout(() => {
            removeToast(id)
        }, 3000);
    }

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((obj) => obj.id !== id));
    }

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed inset-0 z-9999 pointer-events-none">
                {/* top left */}
                <div className="absolute top-4 left-4">
                    {toasts
                        .filter(t => t.position === "top-left")
                        .map(t => (
                            <ToastItem
                                key={t.id}
                                title={t.title}
                                onClose={() => removeToast(t.id)}
                            />
                        ))}
                </div>

                {/* top center */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                    {toasts
                        .filter(t => t.position === "top-center")
                        .map((t, index) => (
                            <div
                                key={t.id}
                                className="absolute top-4 left-1/2 -translate-x-1/2"
                                style={{
                                    zIndex: index + 1,
                                }}
                            >
                                <ToastItem
                                    key={t.id}
                                    title={t.title}
                                    onClose={() => removeToast(t.id)}
                                />
                            </div>
                        ))}
                </div>

                {/* top right */}
                <div className="absolute top-4 right-4">
                    {toasts
                        .filter(t => t.position === "top-right")
                        .map((t, index) => (
                            <div
                                key={t.id}
                                className="absolute top-0 right-0"
                                style={{
                                    zIndex: index + 1,
                                }}
                            >

                                <ToastItem
                                    // key={t.id}
                                    title={t.title}
                                    onClose={() => removeToast(t.id)}
                                />
                            </div>
                        ))}
                </div>
            </div >
        </ToastContext.Provider>
    )
}


function ToastItem({
    title,
    onClose,
}: {
    title: string;
    onClose: () => void;
}) {
    return (
        <div
            className="
                pointer-events-auto
                flex items-center gap-3
                min-w-[320px]
                rounded-xl
                border border-zinc-200
                bg-white
                px-4 py-3
                shadow-lg
                animate-[toast-in_300ms_ease-out]
      "
        >
            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />

            <p className="flex-1 text-sm font-medium text-zinc-800">
                {title}
            </p>

            <button onClick={onClose}>
                <X className="h-4 w-4 text-zinc-500 hover:text-zinc-900" />
            </button>
        </div>
    );
}

export function useToast() {
    const toastContext = useContext(ToastContext)
    if (!toastContext) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return toastContext as IToastContext
}
