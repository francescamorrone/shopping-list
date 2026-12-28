import { useReducer } from "react";
import { useState } from "react";

const initialState = { items: [] };

//reducer riceve due parametri, lo stato attuale e l’action, e restituisce il nuovo stato
function reducer(state, action) {
    switch (action.type) {
        case "added":
            return {
                ...state,
                items: [
                    ...state.items,
                    { id: crypto.randomUUID(), name: action.payload, isBought: false },
                ],
            };
        default:
            throw new Error(`Azione sconosciuta: ${action.type}`);
    }
}

export default function ShoppingList() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() === "") return;
        dispatch({ type: "added", payload: name.trim() });
        setName("");
    }

    return (
        <main>
            <h1>Lista della spesa</h1>
            <p>Prodotti: {state.items.length}</p>
            <ul>
                {state.items.map((item) => (
                    <li key={item.id}>{item.name}</li>
                )
            )}
            </ul>

            <form onSubmit={handleSubmit}>
                <laber htmlFor="name">Prodotto</laber>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => { setName(e.target.value) }}
                ></input>
                <button
                    type="submit"
                >
                    Invia
                </button>
            </form>
        </main>
    )

    return
}
