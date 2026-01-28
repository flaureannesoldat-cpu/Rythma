'use client'
import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';

interface Song {
    name: string;
    primaryArtists: string;
    downloadUrl: Array<{ quality: string; link: string }>;
    image: Array<{ quality: string; link: string }>;
}

const Home = () => {
    const [favorites, setFavorites] = useState<(Song | null)[]>([null, null, null]);
    const [showSearch, setShowSearch] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<number | null>(null);

    useEffect(() => {
        window.playSong = playSong;
        
        const handleAddFavorite = (event: CustomEvent) => {
            const { song, slotIndex } = event.detail;
            setFavorites((prevFavorites) => {
                const newFavorites = [...prevFavorites];
                newFavorites[slotIndex] = song;
                return newFavorites;
            });
            setShowSearch(false);
        };
        
        window.addEventListener('addFavorite', handleAddFavorite as EventListener);
        
        return () => {
            delete window.playSong;
            window.removeEventListener('addFavorite', handleAddFavorite as EventListener);
        };
    }, []);

    const removeFromFavorites = (slotIndex: number) => {
        const newFavorites = [...favorites];
        newFavorites[slotIndex] = null;
        setFavorites(newFavorites);
    };

    return (
        <div className="min-h-screen" style={{
            backgroundImage: 'url("/background.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
        }}>
            <Head>
                <title>Music Favorites</title>
            </Head>

            <div className="container mx-auto p-8">
                <h1 className="text-white text-4xl font-bold text-center mb-16 mt-8">
                    Choisi tes 3 musiques préférées
                </h1>

                <div className="flex justify-center gap-8 mb-12 flex-wrap">
                    {favorites.map((song, index) => (
                        <div key={index} className="relative">
                            {song ? (
                                <Card className="bg-gray-700 border-0 p-6 w-64 h-72 flex flex-col items-center justify-center text-center">
                                    <img
                                        src={song.image[0]?.link}
                                        alt={song.name}
                                        className="w-48 h-48 rounded-lg mb-4 object-cover"
                                    />
                                    <h3 className="text-white font-bold text-sm truncate w-full">
                                        {song.name}
                                    </h3>
                                    <p className="text-gray-300 text-xs truncate w-full">
                                        {song.primaryArtists}
                                    </p>
                                    <Button
                                        onClick={() => removeFromFavorites(index)}
                                        variant="destructive"
                                        className="mt-4 text-sm"
                                    >
                                        Remove
                                    </Button>
                                </Card>
                            ) : (
                                <Button
                                    onClick={() => {
                                        setSelectedSlot(index);
                                        setShowSearch(true);
                                    }}
                                    variant="outline"
                                    className="bg-gray-600 hover:bg-gray-700 border-0 rounded-lg p-6 w-64 h-72 flex flex-col items-center justify-center text-center transition-all"
                                >
                                    <div className="text-white text-5xl mb-4">+</div>
                                    <span className="text-gray-300 font-semibold">Add Music</span>
                                </Button>
                            )}
                        </div>
                    ))}
                </div>

                <audio id="audioPlayer" className="hidden"></audio>

                <Dialog open={showSearch} onOpenChange={setShowSearch}>
                    <DialogContent className="bg-gray-800 border-gray-700">
                        <DialogHeader>
                            <DialogTitle className="text-white">Search Songs</DialogTitle>
                        </DialogHeader>

                        <div className="space-y-4">
                            <Input
                                id="Search"
                                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                                onKeyPress={(e) => e.key === 'Enter' && SearchSongs(selectedSlot!)}
                                placeholder="Enter song name"
                                autoFocus
                            />
                            <Button
                                onClick={() => SearchSongs(selectedSlot!)}
                                className="w-full bg-green-500 hover:bg-green-600"
                            >
                                Search
                            </Button>
                        </div>

                        <div id="loading" className="hidden text-white text-center">Loading...</div>
                        <div id="error" className="hidden text-red-500 text-center"></div>

                        <ScrollArea className="max-h-96 rounded-md border border-gray-700">
                            <ul id="playlist" className="p-4 space-y-3"></ul>
                        </ScrollArea>
                    </DialogContent>
                </Dialog>

                {/* Continue Button */}
                {favorites.every(f => f !== null) && (
                    <div className="flex justify-center mt-12">
                        <Button
                            size="lg"
                            className="bg-green-500 hover:bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl"
                        >
                            ✓
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;

function playSong(songSrc: string, songimg: string) {
    const audioPlayer = document.getElementById("audioPlayer") as HTMLAudioElement;
    if (audioPlayer) {
        audioPlayer.src = songSrc;
        audioPlayer.play();
    }
}

function SearchSongs(slotIndex: number) {
    const SearchSong = document.getElementById("Search") as HTMLInputElement;
    const query = SearchSong?.value.toLowerCase().trim();

    if (!query) {
        alert("Please enter a song name");
        return;
    }

    const loading = document.getElementById("loading");
    const errorDiv = document.getElementById("error");
    const playlist = document.getElementById("playlist");

    if (loading) loading.style.display = "block";
    if (errorDiv) errorDiv.style.display = "none";
    if (playlist) playlist.innerHTML = "";

    const apiUrl = `http://localhost:3001/api/music/search?query=${encodeURIComponent(query)}`;

    fetch(apiUrl, { method: "GET" })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then((songData) => {
            if (loading) loading.style.display = "none";

            if (!songData.data || !songData.data.results || songData.data.results.length === 0) {
                if (errorDiv) {
                    errorDiv.textContent = "No songs found. Try a different search.";
                    errorDiv.style.display = "block";
                }
                return;
            }

            for (const song of songData.data.results) {
                const songName = song.name;
                const artistName = song.primaryArtists;
                const imageUrl = song.image?.[0]?.link || "https://via.placeholder.com/500x500?text=No+Image";
                const previewUrl = song.downloadUrl?.[0]?.link || "";

                if (imageUrl) {
                    const safeImageUrl = imageUrl.replace(/"/g, "&quot;");
                    const safePreviewUrl = previewUrl.replace(/'/g, "\\'");
                    const safeSongName = songName.replace(/'/g, "\\'");
                    const safeArtistName = artistName.replace(/'/g, "\\'");

                    playlist!.innerHTML += `<li class="bg-gray-700 hover:bg-gray-600 p-4 rounded-lg cursor-pointer transition-all hover:scale-105 flex flex-col">
                        <img src="${imageUrl}" alt="${songName}" class="w-full h-64 rounded-lg object-contain mb-3">
                        <div class="flex-1 text-center w-full mb-2">
                            <div class="text-white text-sm font-bold line-clamp-2 mb-1">${songName}</div>
                            <div class="text-gray-300 text-xs line-clamp-1">${artistName}</div>
                        </div>
                        <div class="flex gap-2 mt-2 w-full">
                            ${previewUrl ? `
                                <button class="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded p-2 text-sm font-semibold transition-colors flex items-center justify-center" onclick="playPreview('${safePreviewUrl}')">PLAY</button>
                                <button class="flex-1 bg-red-500 hover:bg-red-600 text-white rounded p-2 text-sm font-semibold transition-colors flex items-center justify-center" onclick="pauseSong()">STOP</button>
                            ` : '<div class="flex-1 text-gray-400 text-xs text-center p-2">No preview available</div>'}
                        </div>
                        <button onclick="selectSong('${safeSongName}', '${safeArtistName}', '${safeImageUrl}', ${slotIndex})" class="w-full mt-2 bg-green-500 hover:bg-green-600 text-white font-semibold p-2 rounded transition-colors">SELECT</button>
                    </li>`;
                }
            }
        })
        .catch((error) => {
            if (loading) loading.style.display = "none";
            console.error("Error:", error);
            if (errorDiv) {
                errorDiv.textContent = "Error: " + error.message;
                errorDiv.style.display = "block";
            }
        });
}

if (typeof window !== 'undefined') {
    (window as any).playPreview = function(previewUrl: string) {
        const audioPlayer = document.getElementById("audioPlayer") as HTMLAudioElement;
        if (audioPlayer) {
            audioPlayer.src = previewUrl;
            audioPlayer.play();
        }
    };

    (window as any).pauseSong = function() {
        const audioPlayer = document.getElementById("audioPlayer") as HTMLAudioElement;
        if (audioPlayer) {
            audioPlayer.pause();
        }
    };

    (window as any).selectSong = function(songName: string, artistName: string, imageUrl: string, slotIndex: number) {
        const song: Song = {
            name: songName,
            primaryArtists: artistName,
            downloadUrl: [{ quality: "320kbps", link: "" }],
            image: [{ quality: "500x500", link: imageUrl }]
        };
        
        const event = new CustomEvent('addFavorite', { 
            detail: { song, slotIndex } 
        });
        window.dispatchEvent(event);
    };
}
