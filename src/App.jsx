import { useState } from 'react'
import ItemList from './components/ItemList.jsx'

export default function App() {
  const [item, setItem] = useState('')
  const [items, setItems] = useState([])

  // A form submit covers both the Add button and the Enter key.
  const handleSubmit = (e) => {
    e.preventDefault()
    const text = item.trim()
    if (!text) return
    setItems((prev) => [...prev, { id: Date.now(), text }])
    setItem('')
  }

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

  return (
    <main className="app card">
      <h1 className="title">Add Items to List</h1>

      <form className="add-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="item"
          placeholder="Type something and press Enter"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </form>

      <ItemList items={items} onRemove={removeItem} />
    </main>
  )
}
