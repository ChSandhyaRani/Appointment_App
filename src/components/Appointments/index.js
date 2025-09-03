import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import {format} from 'date-fns'

import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {
    titleInput: '',
    dateInput: '',
    appointmentsList: [],
    isStarredFilterActive: false,
  }

  onChangeTitleInput = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeDateInput = event => {
    this.setState({dateInput: event.target.value})
  }

  toggleStarredFilter = () => {
    this.setState(prevState => ({
      isStarredFilterActive: !prevState.isStarredFilterActive,
    }))
  }

  toggleIsStarred = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(each => {
        if (each.id === id) {
          return {...each, isStarred: !each.isStarred}
        }
        return each
      }),
    }))
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {titleInput, dateInput} = this.state

    if (titleInput !== '' && dateInput !== '') {
      const formattedDate = format(new Date(dateInput), 'dd MMMM yyyy, EEEE')
      const newAppointment = {
        id: uuidv4(),
        title: titleInput,
        date: formattedDate,
        isStarred: false,
      }

      this.setState(prevState => ({
        appointmentsList: [...prevState.appointmentsList, newAppointment],
        titleInput: '',
        dateInput: '',
      }))
    }
  }

  render() {
    const {
      titleInput,
      dateInput,
      appointmentsList,
      isStarredFilterActive,
    } = this.state

    const filteredAppointments = isStarredFilterActive
      ? appointmentsList.filter(each => each.isStarred === true)
      : appointmentsList

    return (
      <div className="app-container">
        <div className="appointments-container">
          <div className="form-section">
            <form onSubmit={this.onAddAppointment}>
              <h1 className="heading">Add Appointment</h1>
              <label htmlFor="titleInput">Title</label>
              <input
                id="titleInput"
                type="text"
                value={titleInput}
                onChange={this.onChangeTitleInput}
              />
              <label htmlFor="dateInput">Date</label>
              <input
                id="dateInput"
                type="date"
                value={dateInput}
                onChange={this.onChangeDateInput}
              />
              <button type="submit">Add</button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointments-img"
            />
          </div>
          <hr />
          <div className="appointments-list-header">
            <h1 className="appointments-heading">Appointments</h1>
            <button
              type="button"
              className={`starred-btn ${isStarredFilterActive ? 'active' : ''}`}
              onClick={this.toggleStarredFilter}
            >
              Starred
            </button>
          </div>
          <ul className="appointments-list">
            {filteredAppointments.map(each => (
              <AppointmentItem
                key={each.id}
                appointmentDetails={each}
                toggleIsStarred={this.toggleIsStarred}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
