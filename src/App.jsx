import Home from "./router/home/home.component";
import Navigation from "./router/navigation/navigation.component";
import Authentication from "./router/authentication/authentication.component";

import { Routes, Route } from "react-router-dom";

const Shop = ()=>{
  return(
    <div><h2>Eu Sou o Shop Component</h2></div>
  )
}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigation />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="auth" element={<Authentication/>}/>
      </Route>
    </Routes>
  );
};

export default App;
