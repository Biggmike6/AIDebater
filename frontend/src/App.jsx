import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from './pages/Home';
import Debate from './pages/Debate';

function App() {

  return (
  
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        <Route path="/debate" element={<Debate />} />
        </Routes>
      </BrowserRouter>
     
    
  )
}

export default App

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Debate from "./pages/Debate";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/debate" element={<Debate />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;