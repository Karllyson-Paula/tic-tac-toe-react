import './Square.css';

function Square({ value, onClick }) {
  return (
    <button
      className={`square square-${value ? value.toLowerCase() : 'empty'}`}
      type="button"
      aria-label={value ? `Casa ocupada por ${value}` : 'Casa vazia'}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

export default Square;
