import React from "react";
import Navbar from "./component/Navbar";
import Utama from "./component/Utama";
import {Link} from 'react-router-dom';
//  import { Navbar } from "react-bootstrap";

class App extends React.Component{
  render(){
    return(
     <> 
     <Navbar />
     <Utama />
     </>
      
    );
  }
}

export default App;