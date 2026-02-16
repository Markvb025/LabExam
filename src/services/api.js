// API service for fetching student data from JSONPlaceholder
const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

/**
 * Fetch students from the API
 * Returns an array of students with additional computed fields
 */
export async function fetchStudents() {
  try {
    const response = await fetch(`${API_BASE_URL}/users`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    // Transform the API data to match our student format
    // Using JSONPlaceholder users endpoint and mapping to student fields
    const courses = [
      'BS Computer Science',
      'BS Information Technology',
      'BS Business Administration',
      'BS Engineering',
      'BS Nursing'
    ]
    
    const students = data.slice(0, 10).map((user, index) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      course: courses[index % courses.length],
      year: (index % 4) + 1, // Years 1-4
      age: 18 + (index % 6), // Ages 18-23
      address: user.address.city
    }))
    
    return students
  } catch (error) {
    console.error('Error in fetchStudents:', error)
    throw error
  }
}

export default fetchStudents
