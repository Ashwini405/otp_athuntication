import { Component } from "react";
import {Card} from "./productCard"
import data from "../assets/Data/products.json"

export class Product extends Component{
    render(){
       return <div>
        <h1>Products:</h1>
        <div style={{display:"flex" , flexDirection:"row"}}>
       {data.map((each_product, id)=> <Card productdata={each_product}  i={id}/>)} 
       </div>  
       {/* list lo vunna every object that is each_product, id=index ==> card component lo vunnayi */}
       </div>
}
}