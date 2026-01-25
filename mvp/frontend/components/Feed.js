"use client";
import { useState } from "react";
import { Star } from "lucide-react";

export default function Feed() {
    const [isOpen, setIsOpen] = useState(false);
    const [rating, setRating] = useState(null);
    const [comment, setComment] = useState("");


    const handleModal = () => {
        setIsOpen(!isOpen);
        setComment("")
        setRating(null)
    };

    const handleSubmitPost = (e) => {
        e.preventDefault();
        alert("Post créé (Ouais c degeux, mais c'est le but)");
        handleModal()
    };

    return (
        <div>
            <button
                onClick={handleModal}
                className="cursor-pointer m-5 px-4 py-2 text-sm hover:bg-gray-700"
            >
                + Créer un post
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white p-6">
                        <h1 className="items-center justify-center text-black">Nouveau post</h1>
                        <form 
                            className="flex flex-col"
                            onSubmit={handleSubmitPost}
                        >
                            <h1 className="m-5 p-10 bg-gray-200 text-black">Musique</h1>
                            <div className="flex">
                                {[1,2,3,4,5].map((star) => (
                                    <button 
                                        type="button" 
                                        className="cursor-pointer" 
                                        key={star} 
                                        onClick={() => setRating(star)}
                                    >
                                        {rating >= star ? <Star fill="black" color="black"/> : <Star color="gray"/>}
                                    </button>
                                ))}
                            </div>
                            <h1 className="text-black">Note : {rating===null ? "Aucune" : `${rating} étoiles`}</h1>
                            <textarea
                                rows={3}
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Ton ressenti sur ce son ..."
                                className="my-4 border border-black text-black resize-none"
                            />
                            <div className="flex gap-4">
                                <button 
                                    type="submit"
                                    className="cursor-pointer text-black" 
                                >
                                    Publier
                                </button>
                                <button 
                                    type="button"
                                    className="cursor-pointer text-black" 
                                    onClick={handleModal}
                                >
                                    Annuler
                            </button>
                        </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}