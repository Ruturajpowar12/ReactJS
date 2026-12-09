import { Component } from "react";
import "./index.css";
class LifeCycle extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log("1. Constructor Called");
  }

  componentDidMount() {
    console.log("2. Component Mounted");
  }

  shouldComponentUpdate() {
    console.log("3. Should Component Update?");
    return true;
  }

  componentDidUpdate() {
    console.log("4. Component Updated");
  }

  componentWillUnmount() {
    console.log("5. Component Unmounted");
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    console.log("Render Method Called");
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
          fontFamily: "Arial",
        }}
      >
        <h1>React Component Life Cycle</h1>
        <h3>Created By: Ruturaj Powar</h3>
        <h2>Count: {this.state.count}</h2>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      show: true,
    };
  }

  render() {
    return (
      <div style={{ textAlign: "center" }}>
        {this.state.show && <LifeCycle />}
        <br />
        <button
          onClick={() =>
            this.setState({
              show: !this.state.show,
            })
          }
        >
          Show / Hide Component
        </button>
      </div>
    );
  }
}

export default App;
