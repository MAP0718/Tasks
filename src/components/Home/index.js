import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import BtnTag from '../BtnTag'
import Task from '../Task'
import './index.css'

class Home extends Component {
  constructor(props) {
    super(props)
    this.state = {
      activeOption: props.tagsList[0].optionId,
      taskInp: '',
      tasksList: [],
      activeTab: undefined,
    }
  }

  getactiveTab = optionId => {
    this.setState({
      activeTab: optionId,
    })
  }

  changeInp = event => {
    this.setState({
      taskInp: event.target.value,
    })
  }

  changeOption = event => {
    this.setState({
      activeOption: event.target.value,
    })
  }

  handleSubmit = event => {
    event.preventDefault()
    const {tagsList} = this.props
    const {taskInp, activeOption} = this.state

    if (taskInp.trim() === '') {
      alert('Task cannot be empty!')
      return
    }

    const newObj = {
      id: uuidv4(),
      taskname: taskInp,
      option: activeOption,
    }

    this.setState(prevState => ({
      tasksList: [...prevState.tasksList, newObj],
      taskInp: '',
      activeOption: tagsList[0].optionId,
    }))
  }

  renderTasks = () => {
    const {tasksList, activeTab} = this.state
    const {tagsList} = this.props

    const filteredTasks = activeTab
      ? tasksList.filter(task => task.option === activeTab)
      : tasksList

    if (filteredTasks.length === 0) {
      return <p className="head">No Tasks Added Yet</p>
    }

    return (
      <ul>
        {filteredTasks.map(task => {
          const tagName = tagsList.find(tag => tag.optionId === task.option)
            ?.displayText
          return <Task key={task.id} taskdetails={{...task, tagName}} />
        })}
      </ul>
    )
  }

  renderRightPart = () => {
    const {tagsList} = this.props
    return (
      <div className="right">
        <h1>Tags</h1>
        <ul className="btn-option">
          {tagsList.map(each => (
            <BtnTag
              key={each.optionId}
              btndetails={each}
              getactiveTab={this.getactiveTab}
            />
          ))}
        </ul>
        <div>
          <h1>Tasks</h1>
          {this.renderTasks()}
        </div>
      </div>
    )
  }

  render() {
    const {tagsList} = this.props
    const {activeOption, taskInp} = this.state
    return (
      <div className="main">
        <div className="left">
          <div className="left-main">
            <h1 className="mar">Create a task!</h1>
            <form onSubmit={this.handleSubmit}>
              <label htmlFor="task" className="mar">
                Task
              </label>
              <br />
              <input
                className="mar inp"
                type="text"
                id="task"
                value={taskInp}
                onChange={this.changeInp}
                placeholder="Enter the task here"
              />
              <br />

              <label htmlFor="tags" className="mar">
                Tags
              </label>
              <br />
              <select
                className="mar inp"
                value={activeOption}
                onChange={this.changeOption}
                id="tags"
              >
                {tagsList.map(eachTag => (
                  <option key={eachTag.optionId} value={eachTag.optionId}>
                    {eachTag.displayText}
                  </option>
                ))}
              </select>
              <br />
              <button type="submit" className="btn mar">
                Add Task
              </button>
            </form>
          </div>
        </div>
        <div className="right-main">{this.renderRightPart(tagsList)}</div>
      </div>
    )
  }
}

export default Home
