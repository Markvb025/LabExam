import { useState, useEffect } from 'react'
import StudentComponent from '../components/StudentComponent'
import { fetchStudents } from '../services/api'

function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadStudents = async () => {
      try {
        setLoading(true)
        const data = await fetchStudents()
        setStudents(data)
        setError(null)
      } catch (err) {
        setError('Failed to fetch students. Please try again later.')
        console.error('Error fetching students:', err)
      } finally {
        setLoading(false)
      }
    }

    loadStudents()
  }, [])

  if (loading) {
    return (
      <div className="students-page">
        <h2>Students List</h2>
        <div className="loading-state">
          <div className="spinner"></div>
          Loading students
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="students-page">
        <h2>Students List</h2>
        <div className="error-state">{error}</div>
      </div>
    )
  }

  return (
    <div className="students-page">
      <h2>Students List</h2>
      <p style={{ marginBottom: '2rem', color: '#666' }}>
        Total Students: {students.length}
      </p>
      <div className="students-list">
        {students.map((student) => (
          <StudentComponent
            key={student.id}
            name={student.name}
            course={student.course || 'N/A'}
            year={student.year || 1}
            initialAge={student.age || 20}
          />
        ))}
      </div>
    </div>
  )
}

export default Students
