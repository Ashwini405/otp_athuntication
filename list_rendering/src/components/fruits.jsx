import { Component } from "react";
export class Fruits extends Component {
  render(){
    return <div>
       <p>
              {this.props.listof_fruits.map((element, i)=>(
                <li key={i}> {element}

                </li>
              ))}
        </p>
    </div>
}
}
