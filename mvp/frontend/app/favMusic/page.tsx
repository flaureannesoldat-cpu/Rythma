'use client'

import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Play, Pause, Trash2, Check, CirclePlus, X } from "lucide-react"

interface Song {
    name: string
    primaryArtists: string
    downloadUrl: { quality: string; link: string }[]
    image: { quality: string; link: string }[]
}

export default function FavoriteMusic() {
    const [favorites, setFavorites] = useState<(Song | null)[]>([null, null, null])
    const [showSearch, setShowSearch] = useState(false)
    const [selectedSlot, setSelectedSlot] = useState<number | null>(null)

    const [query, setQuery] = useState('')
    const [results, setResults] = useState<Song[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const audioRef = useRef<HTMLAudioElement>(null)

    function play(src?: string) {
        if (!src || !audioRef.current) return
        audioRef.current.src = src
        audioRef.current.play()
    }

    function pause() {
        if (audioRef.current) {
            audioRef.current.pause();
        }
    }

    async function searchSongs() {
        if (!query.trim()) return

        setLoading(true)
        setError(null)
        setResults([])

        try {
            const res = await fetch(
                `http://localhost:3001/api/music/search?query=${encodeURIComponent(query)}`
            )
            const data = await res.json()
            setResults(data?.data?.results || [])
            setLoading(false)
        } catch {
            setError('Erreur lors de la recherche')
            setLoading(false)
        }
    }

    function selectSong(song: Song) {
        if (selectedSlot === null) return
        setFavorites(prev => {
            const copy = [...prev]
            copy[selectedSlot] = song
            return copy
        })
        setShowSearch(false)
        setQuery('')
        setResults([])
    }

    function removeFavorite(index: number) {
        setFavorites(prev => {
            const copy = [...prev]
            copy[index] = null
            return copy
        })
    }

    return (
        <div className="min-h-screen bg-cover bg-center bg-fixed bg-black" style={{ backgroundImage: 'url("/background.png")' }}>
            <audio ref={audioRef} />

            <div className="container mx-auto p-8">
                <h1 className="text-white text-6xl font-bold text-center my-20">
                    Choisis tes 3 musiques préférées
                </h1>
                <div className="flex justify-center gap-14 mb-12 flex-wrap">
                    {favorites.map((song, index) => (
                        <div key={index}>
                            {song ? (
                                <div className="flex flex-col items-center gap-10">
                                    <div className="bg-[#2e2e2e] border border-white/20 w-80 h-100 rounded-xl p-4 flex flex-col items-center hover:scale-[0.98] transition"
                                        onMouseEnter={() => play(song.downloadUrl?.[0]?.link)}
                                        onMouseLeave={() => pause()}
                                    >
                                        <img
                                            src={song.image?.[0]?.link}
                                            className="w-full h-auto object-cover rounded-xl mb-3"
                                        />
                                        <div className="text-white text-2xl font-bold w-full text-center">
                                            {song.name}
                                        </div>
                                        <div className="text-gray-300 text-lg w-full text-center">
                                            {song.primaryArtists}
                                        </div>
                                    </div>
                                    <div 
                                        className="bg-[#C57777] p-5 rounded-full cursor-pointer hover:scale-[1.10] transition flex items-center justify-center"
                                        onClick={() => removeFavorite(index)}
                                    >
                                        <Trash2 size={28} color="#872121"/>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => {
                                        setSelectedSlot(index)
                                        setShowSearch(true)
                                    }}
                                    className="w-80 h-50 rounded-2xl bg-gray-500/40 from-gray-700 to-gray-800 flex flex-col items-center justify-center gap-4 transition hover:scale-[1.05] cursor-pointer"
                                >
                                    <CirclePlus size={70} className="text-gray-300" />
                                    <h1 className="text-xl text-white font-medium tracking-wide">Ajouter une musique</h1>
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                {showSearch && (
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50">
                        <div className="relative w-full max-w-2xl max-h-[40rem] bg-[#2e2e2e] border border-white/20 p-8 rounded-2xl flex flex-col">
                            <button
                                onClick={() => setShowSearch(false)}
                                className="absolute top-3 right-3 p-1 rounded-lg hover:bg-red-500/30 cursor-pointer transition-colors"
                            >
                                <X size={30} color="white" />
                            </button>

                            <h1 className="text-white text-3xl font-bold mb-6 text-center">
                                Recherche une musique
                            </h1>
                            <div className="flex gap-3 mb-6">
                                <Input
                                    value={query}
                                    onChange={e => setQuery(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && searchSongs()}
                                    placeholder="Nom du titre ou de l'artiste"
                                    className="bg-[#2a2a2a] border-white/10 text-white"
                                />
                                <Button
                                    onClick={searchSongs}
                                    className="bg-[#18B309] text-black hover:bg-[#148C08] font-semibold cursor-pointer"
                                >
                                    Recherche
                                </Button>
                            </div>

                            {loading && (
                                <div className="text-white text-center py-6">
                                    Recherche en cours…
                                </div>
                            )}
                            {error && (
                                <div className="text-red-500 text-center py-4">
                                    {error}
                                </div>
                            )}

                            <ScrollArea className="flex-1 overflow-y-auto pr-2">
                                <div className="grid grid-cols-1 gap-4">
                                    {results.map((song, index) => (
                                        <div
                                            key={index}
                                            className="flex gap-4 bg-[#2a2a2a] p-4 rounded-xl hover:bg-[#333333] transition"
                                        >
                                            <img
                                                src={song.image?.[0]?.link}
                                                className="w-24 h-24 rounded-lg"
                                            />
                                            <div className="flex-1">
                                                <div className="text-white font-bold text-lg">
                                                    {song.name}
                                                </div>
                                                <div className="text-gray-400 text-sm mb-3">
                                                    {song.primaryArtists}
                                                </div>

                                                <div className="flex gap-2">
                                                    <Button
                                                        className="text-sm cursor-pointer"
                                                        onClick={() =>
                                                            play(song.downloadUrl?.[0]?.link)
                                                        }
                                                    >
                                                        <Play size={16} />
                                                    </Button>
                                                    <Button
                                                        className="text-sm cursor-pointer"
                                                        onClick={pause}
                                                    >
                                                        <Pause size={16} />
                                                    </Button>
                                                    <Button
                                                        className="bg-[#18B309] hover:bg-[#148C08] text-sm coursor-pointer"
                                                        onClick={() => selectSong(song)}
                                                    >
                                                        Choisir
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </div>
                    </div>
                )}

                {favorites.every(f => f) && (
                    <a
                        className="fixed bottom-8 right-8 flex items-center justify-center p-6 rounded-full bg-[#18B309] text-white shadow-lg hover:scale-110 transition-transform cursor-pointer"
                        href="login"
                    >
                        <Check size={36} className="text-black"/>
                    </a>
                )}
            </div>
        </div>
    )
}