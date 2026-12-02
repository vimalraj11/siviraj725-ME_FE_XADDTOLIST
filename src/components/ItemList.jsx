export default function ItemList({ items, onRemove }) {
  if (!items.length) return <p className="empty">No items yet. Add your first one!</p>

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id} className="item">
          <span className="item-text">{item.text}</span>
          <button type="button" className="btn btn-ghost" onClick={() => onRemove(item.id)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}
