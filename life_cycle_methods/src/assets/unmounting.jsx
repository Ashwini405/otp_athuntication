import { Component } from "react";
export class Unmount extends Component{
    constructor(){
        super();
        this.state={time:0,timer:""}
        console.log("constructor")
    }
    componentDidMount(){
        console.log("com did mount")
        this.state.timer=setInterval(()=>{console.log("timer")})


    }
    componentWillUnmount(){
        console.log("unmount")
        clearInterval(this.state.timer)
        this.setState({timer:0,timer:""})
    }
    render(){
        console.log("render method")
        return <div>
            <h1> unmount example</h1>
        </div>
    }
}
export default Unmount