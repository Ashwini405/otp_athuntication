import { Component } from "react";
export class StudentProfileCard extends Component {
  render() {
    console.log(this.props);
    return (
      <div
        style={{
          border: "1px solid black",
          width: "10rem",
          height: "10rem",
          borderRadius: "5%",
          backgroundColor: "skyblue",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <p>Student identity card</p><br></br>
        <h4 style={{ margin: 0 }}>Name: {this.props.name}</h4>
        <h4 style={{ margin: 0 }}>Cource: {this.props.cource}</h4>
        <h5 style={{ margin: 0 }}>Age: {this.props.age}</h5>
       
      </div>
    );
  }
}