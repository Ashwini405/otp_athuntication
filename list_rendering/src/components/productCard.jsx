import {Component} from "react";
export class Card extends Component{
    render(){
        console.log(this.props) //returns objects
        return <div key={this.props.uniuqe_item}  >   
        {/* It helps React uniquely identify each element in the list — so that when something changes, React can update only that item, instead of re-rendering the whole list. */}
            <h5> Title: {this.props.productdata.title}</h5>
            <p>Price: {this.props.productdata.price}</p>
            <img src={this.props.productdata.images} width={150}/>
            <p> <h5>Dascription:</h5> {this.props.productdata.description}</p>
        </div>
}
}