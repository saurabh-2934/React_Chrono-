// Write your code here
import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = props => {
  const {eachData} = props
  console.log(eachData)
  return (
    <div className="card">
      <img src={eachData.imageUrl} alt="project" className="image" />
      <nav className="nav-container">
        <h2>{eachData.projectTitle}</h2>
        <div className="timer">
          <AiFillCalendar className="clock" />
          <p className="duration">{eachData.duration}</p>
        </div>
      </nav>
      <p className="description">{eachData.description}</p>
      <a href={eachData.projectUrl} className="visit">
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
