import React from "react";
import Counter from "./components/Counter/Counter";
import ColorPicker from "./components/ColorPicker/ColorPicker";
import colorpickerData from "./data.json";

class Greeting extends React.Component {
  render() {
    return <h1>Hello {this.props.name}!</h1>;
  }
}

function App() {
  return (
    <>
      {/* <Greeting name="Anton"/> */}
      {/* <Counter /> */}
      <ColorPicker data={colorpickerData} />
    </>
  );
}

export default App;
