import './index.css'

const BtnTag = props => {
  const {btndetails, getactiveTab} = props
  const {optionId, displayText} = btndetails
  const selectActivetab = () => {
    getactiveTab(optionId)
  }

  return (
    <li>
      <button type="button" className="btn-tag" onClick={selectActivetab}>
        {displayText}
      </button>
    </li>
  )
}

export default BtnTag
