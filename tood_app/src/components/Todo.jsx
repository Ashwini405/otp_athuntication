import { Component } from "react";

export class TodoApp extends Component{
    constructor(){
        super();
        this.state={
            input:"",
            todosData:[]
        }
    }
    handleInputchange(e){
        this.setState({input:e.target.valude})
    }
    handleSubmit(){
        // this.state.todosData.push(this.state.input)
        // this.setState({todosData:this.state.todosData})
        this.setState({})
    }

    render(){
        return <div>
            <div>
           <input type="text" name="todo" onChange={(e)=>this.handleInputchange.} /><button>add</button>
        </div>
        <table>
            <th>
                <tr>
                    <td>Todo task</td>
                    <td></td>
                </tr>
            </th>
        </table>
        </div>
        
    }
}