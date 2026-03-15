import React, { Component } from 'react'

export class ClassComp extends Component {
    constructor(props:any){
        super(props)
        this.state={
            name: "santhosh"
        }
    };

    componentDidMount(): void {
        // api call
        console.log(123)
        console.log(this.state)
    };

    componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<{}>, snapshot?: any): void {
        
    };


      render() {
    return (
      <div>
        <h1>Welcome to class based component</h1>
      </div>
    )
  }
}

export default ClassComp
