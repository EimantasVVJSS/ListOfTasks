  
import './Main.css'
import Search from '../search/Search'
import Task from '../task/Task'
import Tasks from '../tasks/Tasks'
function Main() {
  return (
   <>

   <Search/>
    <Task/>
    <Tasks/>
    
    <div className='container2'>

      <ul>
        <h2>List of Tasks to be Done</h2>
        <br></br>
        <br></br>
        <li>Wake up</li>
        <li>Go to Gym</li>
        <li>Take bath</li>
        <li>Take breakfast</li>
        <li>Go to training</li>
        <li>Do Assignments</li>
        <li>Have Lunch</li>
        <li>Interact with friends</li>
        <li>Practise Programming</li>
        <li>Sleep</li>
      </ul>

      <div className="container2buttons">
        <button className='button2'><a href="#">Doing</a></button>
        <button className='button2'><a href="#">Done</a></button>
      </div>

    </div>

   </>
  )
}

export default Main
