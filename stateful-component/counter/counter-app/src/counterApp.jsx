import React from "react";
import { createRoot } from "react-dom/client";

function CounterDisplay({ count }) {
  // TODO: "Fizz" if divisible by 5, "Buzz" divisible by 7, "FizzBuzz" if divisible by both 5 and 7

  if (count === 0) {
    return <p>Nilai saat ini: {count}</p>
  }

  if (count % 5 === 0 && count % 7 === 0) {
    return <p>Nilai saat ini: {count} - FizzBuzz</p>
  }

  if (count % 5 === 0) {
    return <p>Nilai saat ini: {count} - FIZZ</p>
  }

  if (count % 7 === 0) {
    return <p>Nilai saat ini: {count} - BUZZ</p>
  }

  return <p>Nilai saat ini: {count}</p>
}

function IncreaseButton({ increase }) {
  return (
    <div>
      <button onClick={increase}>Tambah</button>
    </div>
  );
}

function ResetButton({ reset }) {
  return (
    <div>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

class CounterApp extends React.Component {
  constructor(props) {
    super(props);

    // inisialisasi nilai count dalam state
    this.state = {
      count: 0,
    };

    // binding event handler
    this.onIncreaseEventHandler = this.onIncreaseEventHandler.bind(this);
    this.onResetEventHandler = this.onResetEventHandler.bind(this);
  }

  onIncreaseEventHandler() {
    this.setState((previousState) => {
      return {
        count: previousState.count + 1,
      };
    });
  }

  onResetEventHandler() {
    this.setState(() => {
      return {
        count: 0,
      };
    });
  }

  render() {
    return (
      <div>
        <IncreaseButton increase={this.onIncreaseEventHandler} />
        <CounterDisplay count={this.state.count} />
        <ResetButton reset={this.onResetEventHandler} />
      </div>
    );
  }
}

const root = createRoot(document.getElementById("root"));
root.render(<CounterApp />);

// export default CounterApp;