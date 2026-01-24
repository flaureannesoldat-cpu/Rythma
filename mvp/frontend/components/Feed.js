"use client";
import { useState } from "react";

export default function Feed() {
    const [counter, setCounter] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    const handleOpenModal = () => {
        setIsOpen(true);
    };

    const handleCloseModal = () => {
        setIsOpen(false);
    };

    const handleSubmitPost = (e) => {
        e.preventDefault();
        alert("Post créé (Ouais c degeux, mais c'est le but)");
        setCounter(counter + 1);
        setIsOpen(false);
    };

  return (
    <>
      <h1 className="mb-4 text-xl font-bold">
        Ça c'est le feed
      </h1>

      <button
        onClick={handleOpenModal}
        className="cursor-pointer border border-black px-4 py-2 text-sm hover:bg-gray-100"
      >
        + Créer un post
      </button>

      <h1 className="mt-4">Posts créés : {counter}</h1>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="w-[90%] max-w-md border border-black bg-white p-4">
            <h2 className="mb-4 text-lg font-bold">
              Nouveau post
            </h2>

            <form onSubmit={handleSubmitPost} className="flex flex-col gap-3">
              {/* Musique */}
              <input
                type="text"
                placeholder="Nom de la musique"
                className="border border-black px-2 py-1 text-sm"
              />

              <input
                type="text"
                placeholder="Artiste"
                className="border border-black px-2 py-1 text-sm"
              />

              <select className="border border-black px-2 py-1 text-sm">
                <option value="">Note</option>
                <option>⭐</option>
                <option>⭐⭐</option>
                <option>⭐⭐⭐</option>
                <option>⭐⭐⭐⭐</option>
                <option>⭐⭐⭐⭐⭐</option>
              </select>

              <textarea
                placeholder="Description"
                className="border border-black px-2 py-1 text-sm"
              />

              <input
                type="file"
                className="text-sm"
              />

              <div className="mt-2 flex gap-2">
                <button
                  type="submit"
                  className="border border-black px-3 py-1 text-sm hover:bg-gray-100"
                >
                  Publier
                </button>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="border border-black px-3 py-1 text-sm hover:bg-gray-100"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
