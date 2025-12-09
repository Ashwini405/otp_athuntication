import { Component } from "react";
export class Airoplain extends Component {
    constructor() {
        super();
        this.state = { plane: 0 }
    }
    startplane = () => {
        this.setState({ plane: 1 })
    }
    stopplane = () => {
        this.setState({ plane: 0 })
    }

    render() {

        if (this.state.plane == 0) {
            return <div>
                <p>start the plane</p>
                <button onClick={this.startplane}> start</button>
            </div>
        }
        else (this.state.plane == 1)
            return <div>
                <p>Stop plane</p>
                <button onClick={this.stopplane}> Stop</button>

            </div>
        }
    }

