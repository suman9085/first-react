
import Display from "./components/Display";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
import Phone from "./components/Phone";
import Test from "./components/Test";
import Counter from "./components/Counter";
import Counter2 from "./components/Counter2";
import Hide from "./components/Hide";
import TextShow from "./components/TextShow";
import Counter3 from "./components/Counter3";
import Test2 from "./components/Test2";
import Test3 from "./components/Test3";
import Test4 from "./components/Test4";
import ColorChange from "./components/ColorChange";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/display" element={<Display />} />
          <Route path="/phone" element={<Phone />} />
          <Route path="/" element={<Test/>} />
          <Route path="/counter" element={<Counter/>} />
          <Route path="/counter2" element={<Counter2/>} />
          <Route path="/hide" element={<Hide/>} />
          <Route path="/text" element={<TextShow/>} />
          <Route path="/counter3" element={<Counter3/>} />
          <Route path="/test2" element={<Test2/>} />
          <Route path="/test3" element={<Test3/>} />
          <Route path="/test4" element={<Test4/>} />
          <Route path="/colorchange" element={<ColorChange/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
