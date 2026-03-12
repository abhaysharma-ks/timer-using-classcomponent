import React from "react";
import reactDOM from "react-dom/client";

class Timer extends React.Component {
  constructor() {
    super();
    this.state={
      seconds: 0,
      isRunning: false,
    };
  }

  startTimer = () => {
    if (!this.state.isRunning) {
      this.interval = setInterval(() => {
        this.setState((prevState) => ({ seconds: this.state.seconds + 1 }));
      }, 1000);
      this.setState({isRunning:true});
    }
  };

  stopTimer=()=>{
    clearInterval(this.interval)
    this.setState({isRunning:false})
  }

  resetTimer=()=>{
    clearInterval(this.interval)
    this.setState({isRunning:false,seconds:0})

  }

  render(){
    return(
        <div>
            <h1>Timer App</h1>
            <h2>{this.state.seconds}</h2>
            <button onClick={this.startTimer}>start</button>
            <button onClick={this.stopTimer}>stop</button>
            <button onClick={this.resetTimer}>reset</button>
        </div>
    )
  }
}


reactDOM.createRoot(document.getElementById("root")).render(<Timer/>)