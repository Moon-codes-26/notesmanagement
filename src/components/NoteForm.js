import { useState } from "react";

function NoteForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const trimmedTitle = title.trim();
        const trimmedContent = content.trim();

        if (!trimmedTitle || !trimmedContent) return;

        const saved = await onAdd(trimmedTitle, trimmedContent);

        if (saved) {
            setTitle("");
            setContent("");
        }
    };

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <input
                className="note-title-input"
                placeholder="Note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="note-content-input"
                placeholder="Write something important..."
                rows="5"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button type="submit">Add Note</button>
        </form>
    );
}

export default NoteForm;