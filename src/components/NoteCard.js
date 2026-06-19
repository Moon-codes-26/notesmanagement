import { useState } from "react";

function NoteCard({ note, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(note.title);
    const [editedContent, setEditedContent] = useState(note.content);

    const formatDate = (date) => {
        if (!date) return "Just now";
        return new Intl.DateTimeFormat("en", {
            month: "short",
            day: "numeric",
            year: "numeric",
        }).format(date);
    };

    const handleSave = async () => {
        const trimmedTitle = editedTitle.trim();
        const trimmedContent = editedContent.trim();

        if (!trimmedTitle || !trimmedContent) return;

        const saved = await onUpdate(note.id, trimmedTitle, trimmedContent);
        if (saved) {
            setIsEditing(false);
        }
    };

    return (
        <article className="card">
            <div className="card-top">
                <span className="card-date">{formatDate(note.updatedAt || note.createdAt)}</span>
                <div className="card-actions">
                    <button className="action-btn" onClick={() => setIsEditing((prev) => !prev)}>
                        {isEditing ? "Cancel" : "Edit"}
                    </button>
                    <button className="action-btn danger" onClick={() => onDelete(note.id)}>
                        Delete
                    </button>
                </div>
            </div>

            {isEditing ? (
                <div className="edit-panel">
                    <input
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                    />
                    <textarea
                        rows="4"
                        value={editedContent}
                        onChange={(e) => setEditedContent(e.target.value)}
                    />
                    <button className="save-btn" onClick={handleSave}>
                        Save Changes
                    </button>
                </div>
            ) : (
                <>
                    <h3>{note.title}</h3>
                    <p>{note.content}</p>
                </>
            )}
        </article>
    );
}

export default NoteCard;