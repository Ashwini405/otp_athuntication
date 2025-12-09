
import './App.css'
import { useState } from 'react'
import StudentList from "./Compontents.jsx/studentlist";
import S_Score from './Compontents.jsx/studentScore';


function App() {
  const [start, setstart] = useState(false)
  const students = ["Sharath", "Riya", "Karan", "Neha"];

  const handlecarStart =() =>{
    setstart(!start)
    
  }
  console.log(start)


  return (
    <>
    <p>Car</p>
    <p style={{color:start? "green":"red" }}>{start? " Car stoped":" car startd"}</p>
    <button onClick={()=>handlecarStart()}>{start? "stop":"start"}</button>
    {start && <p>Lights are on</p>}
    {/* <Bike isstarted={start}><h1>HeroHonda</h1></Bike> */}
    <div style={{ textAlign: "left", marginTop: "20px" }}>
      <h2>Student List:</h2>
      <StudentList names={students} />
    </div>
    <div >
      <S_Score name="Riya" score={85} />
      <S_Score name="Karan" score={45} />
    </div>
    
    </>
  )
}



export default App
