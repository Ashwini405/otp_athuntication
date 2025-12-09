
import { Component } from "react";
import {Product} from "./components/productList"
import { StudentProfileCard } from "./components/StudentProfile";
import { UserProfile } from "./components/UserProfile";
import {Fruits} from "./components/fruits";
import { Studentsgrades } from "./components/lisofobjects";


class App extends Component{
  render(){
    return <div>
     
      
      <Product/>
      <h2> Student Details</h2>
        <StudentProfileCard
          name="jhon Doe"
          cource="React"
          age={22}
          specialization={["math", "physics", "computers"]}

        />
        <StudentProfileCard
          name="Emma Smith"
          cource="Node.js"
          age={20}
          specialization={["drawing", "physics", "math"]}
        />
        <StudentProfileCard
          name="Ashwini"
          cource="Django"
          age={21}
          specialization={["Python", "Databases", "APIs"]}
        />
        <h1> USERS:</h1>
        <UserProfile
         name="Alice"
        email="alice@example.com"
        hobbies={["Reading", "Coding", "Traveling"]}
        />
        <UserProfile
         name="Alice"
        email="alice@example.com"
        hobbies={["Reading", "Coding", "Traveling"]}
        
        />
        <h1> List of array:</h1>
        <Fruits
         
        listof_fruits={["apple,","Banana"]}
        />

        <h1>ListOfObjects::</h1>
        <Studentsgrades
        students= {[
              { id: 1, name: "John", grade: "A" },
              { id: 2, name: "Emma", grade: "B" },
              { id: 3, name: "Liam", grade: "C" }
            ]}

        />
    </div>

  }
}
export default App;
