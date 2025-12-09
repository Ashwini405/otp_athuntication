import { Component } from "react";
export class UserProfile extends Component{
    render(){
        return(
            
          <div
           style={{
          border: "1px solid black",
          width: "20rem",
          height: "15rem",
          borderRadius: "5%",
          backgroundColor: "skyblue",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
        >
            <h2> USER DETAILS:</h2>
             <h4 style={{ margin: 0 }}>Name: {this.props.name}</h4>
             <h4 style={{ margin: 0 }}>Cource: {this.props.email}</h4>
             <p>
              {this.props.hobbies.map((element, i)=>(
                <li key={i}> {element}

                </li>
              ))}
             </p>
             
            

          </div>  
        )
    }
}