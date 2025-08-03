// Write your code here
import {Component} from 'react'
import {Chrono} from 'react-chrono'

import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

class TimelineView extends Component {
  switchCase = () => {
    const {timelineItemsList} = this.props
    return timelineItemsList.map(eachData => {
      switch (eachData.categoryId) {
        case 'PROJECT':
          return <ProjectTimelineCard key={eachData.id} eachData={eachData} />
        case 'COURSE':
          return <CourseTimelineCard key={eachData.id} eachData={eachData} />
        default:
          return null
      }
    })
  }

  render() {
    const {timelineItemsList} = this.props
    return (
      <div className="timeline-container">
        <h1 className="journey-heading">
          JOURNEY OF <span className="ccbp-heading">MY ALL Projects Saurabh</span>
        </h1>
        <div className="chrono-container">
          <Chrono
            mode="VERTICAL_ALTERNATING"
            items={timelineItemsList}
            theme={{
              primary: '#0967d2',
              secondary: 'white',
              titleColor: '#0967d2',
            }}
          >
            {this.switchCase()}
          </Chrono>
        </div>
      </div>
    )
  }
}

export default TimelineView
