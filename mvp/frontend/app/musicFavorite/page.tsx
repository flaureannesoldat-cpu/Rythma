'use client'

import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Card } from '@/components/ui/card'
import { Play, Pause, Trash2, Check, CirclePlus } from "lucide-react"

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
                                    <div className="bg-gray-500 border border-white/30 w-80 h-100 rounded-xl p-4 flex flex-col items-center hover:scale-[1.05] transition">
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
                                        className="bg-red-500 p-5 rounded-full cursor-pointer hover:scale-[1.10] transition flex items-center justify-center"
                                        onClick={() => removeFavorite(index)}
                                    >
                                        <Trash2 size={24} />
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

                <Dialog open={showSearch} onOpenChange={setShowSearch}>
                    <DialogContent className="bg-gray-800">
                        <DialogHeader>
                            <DialogTitle className="text-white">Search Songs</DialogTitle>
                        </DialogHeader>

                        <div className="flex gap-2">
                            <Input
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && searchSongs()}
                                placeholder="Enter song name"
                            />
                            <Button onClick={searchSongs}>Search</Button>
                        </div>

                        {loading && <div className="text-white text-center">Loading...</div>}
                        {error && <div className="text-red-500 text-center">{error}</div>}

                        <ScrollArea className="max-h-96 mt-4">
                            <ul className="space-y-4">
                                {results.map((song, index) => (
                                    <li
                                        key={index}
                                        className="bg-gray-700 p-4 rounded"
                                    >
                                        <img
                                            src={song.image?.[0]?.link}
                                            className="w-full h-48 object-cover rounded mb-2"
                                        />
                                        <div className="text-white font-bold">{song.name}</div>
                                        <div className="text-gray-300 text-sm">
                                            {song.primaryArtists}
                                        </div>

                                        <div className="flex gap-2 mt-3">
                                            <Button
                                                onClick={() =>
                                                    play(song.downloadUrl?.[0]?.link)
                                                }
                                            >
                                                PLAY
                                            </Button>
                                            <Button
                                                className="bg-green-500 hover:bg-green-600"
                                                onClick={() => selectSong(song)}
                                            >
                                                SELECT
                                            </Button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </ScrollArea>
                    </DialogContent>
                </Dialog>
                {favorites.every(f => f) && (
                    <div className="flex justify-center mt-12">
                        <Button className="w-16 h-16 rounded-full text-2xl bg-green-500">
                            <Check />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}