import { useState } from 'react'
import { Link } from 'react-router-dom'
import StudentComponent from '../components/StudentComponent'

function Home() {
  const [featuredStudents] = useState([
    { id: 1, name: 'John Reyes', course: 'BS Computer Science', year: 3, age: 21 },
    { id: 2, name: 'Maria Garcia', course: 'BS Information Technology', year: 2, age: 20 },
  ])

  return (
    <div className="home-page">
      <h2>Welcome to Student Info App</h2>
      <p>Manage and view student information easily</p>
      
      <Link to="/students">
        <button className="cta-button">View All Students</button>
      </Link>

      <div style={{ marginTop: '3rem' }}>
        <h3 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Featured Students</h3>
        <div className="students-list">
          {featuredStudents.map(student => (
            <StudentComponent
              key={student.id}
              name={student.name}
              course={student.course}
              year={student.year}
              initialAge={student.age}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
