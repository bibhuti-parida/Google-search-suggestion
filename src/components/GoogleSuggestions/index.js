import {Component} from 'react'
import SuggestionItem from '../SuggestionItem'
import './index.css'

class GoogleSuggestions extends Component {
  // state = {
  //   searchInput: '',
  // }
  state = {
    searchInput: '',
  }
  // onChangeSearchInput = event => {
  //   this.setState({searchInput: event.target.value})
  // }
  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }
  onSelectSuggestion = suggestion => {
    this.setState({searchInput: suggestion})
  }

  render() {
    const {suggestionsList} = this.props
    const {searchInput} = this.state

    // const filteredSuggestions = suggestionsList.filter(each =>
    //   each.suggestion.toLowerCase().includes(searchInput.toLowerCase()),
    // )
    const filteredSuggestions = suggestionsList.filter(each =>
      each.suggestion.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="google-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
          alt="google logo"
          className="google-logo"
        />
        <div className="search-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
            alt="search icon"
            className="search-icon"
          />
          <input
            type="search"
            placeholder="Search Google"
            value={searchInput}
            onChange={this.onChangeSearchInput}
            className="search-input"
          />
        </div>
        <ul className="suggestions-list">
          {filteredSuggestions.map(each => (
            <SuggestionItem
              key={each.id}
              details={each}
              onSelectSuggestion={this.onSelectSuggestion}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default GoogleSuggestions
