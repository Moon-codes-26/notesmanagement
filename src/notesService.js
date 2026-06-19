import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export const addNote = async (title, content) => {
    await addDoc(collection(db, "notes"), {
        title,
        content,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
};

export const getNotes = async () => {
    const snapshot = await getDocs(collection(db, "notes"));

    return snapshot.docs.map((docSnap) => {
        const data = docSnap.data();

        return {
            id: docSnap.id,
            title: data.title || "",
            content: data.content || "",
            createdAt: data.createdAt?.toDate?.() || null,
            updatedAt: data.updatedAt?.toDate?.() || null,
        };
    });
};

export const updateNote = async (id, title, content) => {
    const noteRef = doc(db, "notes", id);
    await updateDoc(noteRef, {
        title,
        content,
        updatedAt: serverTimestamp(),
    });
};

export const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
};