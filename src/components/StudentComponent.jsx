import { useState } from 'react'

function StudentComponent({ name, course, year, initialAge }) {
  // Using state to manage displayed data
  const [age, setAge] = useState(initialAge)
  const [isExpanded, setIsExpanded] = useState(false)

  // Event handler for button click
  const handleRemove = () => {
    alert(`Student ${name} has been removed!`)
  }

  // Event handler to toggle expanded state
  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Year:</strong> {year}</p>
      {isExpanded && (
        <p><strong>Age:</strong> {age} years old</p>
      )}
      <span className="year-badge">Year {year}</span>
      
      <div style={{ marginTop: '1rem' }}>
        <button 
          onClick={toggleExpand}
          style={{ marginRight: '0.5rem', backgroundColor: '#3498db' }}
        >
          {isExpanded ? 'Show Less' : 'Show More'}
        </button>
        <button onClick={handleRemove}>
          Remove
        </button>
      </div>
    </div>
  )
}

export default StudentComponent
