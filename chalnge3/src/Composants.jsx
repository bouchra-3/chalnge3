import React, { useState } from "react";
import CharacterCard from "./CharacterCard";
import "./Composants.css";


const initialCharacters = [
  {
    id: 1,
    name: "Bob l’éponge",
    description: "Un personnage joyeux qui vit dans un ananas sous la mer.",
    image: "https://img.icons8.com/color/240/spongebob-squarepants.png", // OK
  },
  {
    id: 2,
    name: "Patrick",
    description: "L’ami fidèle de Bob, un peu lent mais gentil.",
    image: "https://www.pngkit.com/png/detail/268-2681529_patrick-star.png", // corrigé
  },
   {
    id: 3,
    name: "Sandy",
    description: "Une écureuil texane qui vit sous l’eau grâce à une combinaison.",
    image: "https://www.pngkit.com/png/detail/313-3139765_sandy-cheeks.png",

  },
 {
  id: 4,
  name: "Carlo (Squidward)",
  description: "Le voisin grognon de Bob, qui travaille avec lui au Crabe Croustillant.",
  image: "https://gallery.yopriceville.com/var/albums/Free-Clipart-Pictures/Cartoons-PNG/Squidward_Tentacles_SpongeBob_PNG_Clipart_Image.png"
 },

];



function Composants() {
  const [characters, setCharacters] = useState(initialCharacters);

  const handleDelete = (id) => {
    setCharacters(characters.filter((char) => char.id !== id));
  };

  const handleUpdate = (updatedCharacter) => {
    setCharacters(
      characters.map((char) =>
        char.id === updatedCharacter.id ? updatedCharacter : char
      )
    );
  };

  return (
    <div className="dashboard">
      {characters.map((char) => (
        <CharacterCard
          key={char.id}
          character={char}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      ))}
    </div>
  );
}

export default Composants;
