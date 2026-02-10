import React, { Component } from "react";
import "./App.css";
import Utama from "./Components/utama";
import { Link } from "react-router-dom";

// class App extends Component {
//   render(){
//     return (
//       <div className="App">
//         <h3 className='judul'>Ini Project Pertama React JS</h3>
//         <p className='subJudul'>Belajar React JS itu mudah</p>
//       </div>
//     );
//   }
// }

// class App extends Component {
//   render() {
//     return (
//       <div className="App container">
//         <div className="alert alert-info">
//           <h3 className="text-danger">Ini Project pertama React JS</h3>
//           <p>Belajar React JS itu mudah</p>
//           <button className="mr-1 btn btn-danger">Setuju</button>
//           <button className="btn btn-info">Iyaaaa</button>
//         </div>
//       </div>
//     );
//   }
// }

// class App extends Component{
//   render(){
//     return(
//       <div className="App container col-sm-6">
//         <Alert type="danger" header="Fatal Error">
//          ini adalah alert tipe danger
//         </Alert>
//         <Alert type="success" header="Success">
//           ini adalah alert tipe success
//         </Alert>
//         <Alert type="warning" header="Warning">
//           ini adalah alert dengan tipe warning
//         </Alert>
//
//     )
//   }
// }

// class App extends Component {
//   render() {
//     return (
//       <div className="card-body">
//         <Media image="satu.png" title="aaa">
//           Cras sit amet nibh libero, in gravida nulla. Nulla vel metus
//           scelerisque ante sollicitudin. Cras purus odio, vestibulum in
//           vulputate at, tempus viverra turpis
//         </Media>
//         ;
//         <Media image="dua.png" title="bbb">
//           This is bearbearz
//         </Media>
//       </div>
//     );
//   }
// }

class App extends React.Component {
  render(){
    return(
      <div> <hr/> 
      <Link to="/">Beranda</Link>
      {/* <Link to="/tentangsaya">Tentang Saya</Link>
      <Link to="/karya">Karya</Link>
      <Link to="/kontak">Kontak</Link> */}
      <Link to="/gallery" >Gallery</Link><hr/> 
      <p><Utama /></p>
      </div>
    )
  }
}

  
export default App;
