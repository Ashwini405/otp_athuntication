import { Component } from "react";
export class Studentsgrades extends Component{
    render(){
        console.log(this.props)
        return <div>
          {/* <p>
              {this.props.Students.map((element, id)=>(
                <li key={id}> {element.name} {element.grade}

                </li>
              ))}
        </p> */}
        </div>
    }
}