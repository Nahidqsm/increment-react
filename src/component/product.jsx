import { Component } from 'react';
class Product extends Component {
    state = {
        count: 0
    }
    render() {
        return (
            <>
                <span >{this.format()}</span>
                <button onClick={this.increment}>+</button>
            </>
        );
    }
    increment = () => {
        this.setState({ count: this.state.count + 1 })

    }
    format = () => {
        if (this.state.count === 0) {
            return "zero";
        } else {
            return this.state.count;
        }


    }
}

export default Product;
