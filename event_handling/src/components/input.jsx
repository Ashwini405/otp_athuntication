import { Component } from "react";
export class Input extends Component{
     input(event){
        console.log("hitting", event.target.value)
     }

    render(){
        return <div>
            <input type="text"  onChange={()=>this.input(event)} />
        </div>
    }
}