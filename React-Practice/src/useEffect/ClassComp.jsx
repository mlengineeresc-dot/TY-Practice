import React, { Component } from "react";

export default class ClassComp extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  componentDidMount = () => {
    
    document.title = `mounting  ${this.state.count}`;
    console.log("mounting");


  };

  componentDidUpdate = () => {

    
    document.title = `mounting  ${this.state.count}`;
    console.log("updating");

  };

//   componentWillUnmount = () => {
    // alert("unmounting");
//   };

  handleChnage = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <button onClick={this.handleChnage}>click</button>
      </div>
    );
  }
}
