
'use client'

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../../components/ui/button";


export default function Login() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')


    try {
    const response = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
  })
    
    const data = await response.json();


   if (response.ok) {
      router.push('/profile')
    } else {
      setError(data.message || "Erreur lors de la connexion");
    }
  } catch (err) {
    setError("Impossible de contacter le serveur");
  }
}
return (
    <form onSubmit={handleSubmit}>
      <input type="email" name="email" placeholder="Email" required />
      <input type="password" name="password" placeholder="Password" required />
      <Button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">Login</Button>
    </form>
  )
}