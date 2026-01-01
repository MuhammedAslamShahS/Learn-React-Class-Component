import React, { PureComponent } from "react";

export default class List extends PureComponent {
    state = {
        score: 5,
        data: [
            {
                id: 1,
                name: "John",
                age: 20,
            },
            {
                id: 2,
                name: "John2",
                age: 20,
            },
        ],
    };

    componentDidMount() {
        alert("Running...");
        console.log("Running....");
    }

    componentWillUnmount() {}

    // shouldComponentUpdate() concept can lern with react purecomponent using
    incrementScore = () => {
        this.setState({
            score: 10,
        });
    };

    render() {
        console.log(this.state.score);
        return (
            <div>
                <h1>List Component</h1>
                <ul>
                    {this.state.data.map((value, index) => {
                        return (
                            <li key={value.id}>
                                {value.id}-{value.name}-{value.age}
                            </li>
                        );
                    })}
                </ul>
                <button onClick={this.incrementScore}>Score Click</button>
            </div>
        );
    }
}
