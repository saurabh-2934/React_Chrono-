// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'

import './index.css'

const CourseTimelineCard = props => {
  const {eachData} = props

  return (
    <div className="card">
      <nav className="nav-container">
        <h2>{eachData.courseTitle}</h2>
        <div className="timer">
          <AiFillClockCircle className="clock" />
          <p className="duration">{eachData.duration}</p>
        </div>
      </nav>
      <p className="description">{eachData.description}</p>
      <ul className="list-container">
        {eachData.tagsList.map(eachTags => (
          <li className="list">
            <p className="course-name">{eachTags.name}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CourseTimelineCard
