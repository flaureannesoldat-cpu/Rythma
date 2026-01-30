'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react"


export default function LoginForm() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null);
    const [showPassword, setShowPassword] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);

        if (email.trim() === "" || password.trim() === "") {
            setError("Merci de bien entrer l'email et le mot de passe");
            return;
        };

        try {
            const response = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        
        const data = await response.json();


        if (response.ok) {

            localStorage.setItem("userId", data.user.id);
            localStorage.setItem("username", data.user.name);
            router.push('/feed');
        } else {
            setError(data.message || "Erreur lors de la connexion");
        }
        } catch (err) {
            setError("Impossible de contacter le serveur");
        }
    }
return (
            <div className="min-h-screen flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-md bg-[#333333] rounded-2xl shadow-lg p-8 border border-white/20">
                    <img src="/logo.png" alt="Logo" className="h-24 w-auto mb-10 mt-4 mx-auto" />

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="flex flex-col text-left">
                            <label className="mb-1 font-semibold text-white">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)} 
                                placeholder="Entrez votre adresse email"
                                className="p-3 pr-12 w-full rounded-xl bg-[#EEEEEE] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#18B309]"
                            />
                        </div>
                        <div className="flex flex-col text-left">
                            <label className="mb-1 font-semibold text-white">Mot de passe</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}  
                                    onChange={(e) => setPassword(e.target.value)} 
                                    placeholder="Entrez votre mot de passe"
                                    className="p-3 pr-12 w-full rounded-xl bg-[#EEEEEE] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#18B309]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 mb-2"
                                >
                                    {showPassword ? <EyeOff size={20} className="hover:cursor-pointer"/> : <Eye size={20} className="hover:cursor-pointer"/>}
                                </button>
                            </div>
                        </div>

                        {error && <div className="flex justify-center text-sm text-red-600">{error}</div>}

                        <button type="submit" className="w-full bg-[#666666] hover:bg-[#525252] text-white font-semibold py-2 px-4 rounded-lg mt-2 h-12 cursor-pointer">
                            Se connecter
                        </button>

                        <div className="text-center text-sm text-gray-500">
                            <a href="/register" className="text-[#18B309] text-md hover:underline">Pas encore de compte ?</a>
                        </div>
                    </form>
                </div>
            </div>
        )
}