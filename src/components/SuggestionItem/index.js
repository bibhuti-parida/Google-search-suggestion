import './index.css'

const SuggestionItem = props => {
  const {details, onSelectSuggestion} = props
  const {suggestion} = details

  const handleClick = () => {
    onSelectSuggestion(suggestion)
  }

  return (
    <li className="suggestion-item">
      <p className="suggestion-text">{suggestion}</p>
      <button
        type="button"
        className="arrow-button"
        onClick={handleClick}
        data-testid="arrow"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="arrow-icon"
        />
      </button>
    </li>
  )
}

export default SuggestionItem
