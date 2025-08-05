import React, { useState } from "react";
import "./CharacterCard.css";

function CharacterCard({ character, onDelete, onUpdate }) {
  const [showInfo, setShowInfo] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({ ...character });

  const handleSave = () => {
    onUpdate(editedData);
    setIsEditing(false);
  };

  return (
    <div className="character-card">
      <img
        src={editedData.image}
        alt={editedData.name}
        className="character-image"
        onClick={() => setShowInfo(!showInfo)}
      />

      {showInfo && (
        <div>
          {isEditing ? (
            <div className="edit-inputs">
              <input
                type="text"
                value={editedData.name}
                onChange={(e) =>
                  setEditedData({ ...editedData, name: e.target.value })
                }
              />
              <input
                type="text"
                value={editedData.description}
                onChange={(e) =>
                  setEditedData({ ...editedData, description: e.target.value })
                }
              />
              <input
                type="text"
                value={editedData.image}
                onChange={(e) =>
                  setEditedData({ ...editedData, image: e.target.value })
                }
              />
              <button onClick={handleSave}>Sauvegarder</button>
            </div>
          ) : (
            <div className="character-info">
              <h3>{editedData.name}</h3>
              <p>{editedData.description}</p>
              <div className="character-actions">
                <button onClick={() => setIsEditing(true)}>Modifier</button>
                <button onClick={() => onDelete(character.id)}>Supprimer</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default CharacterCard;
