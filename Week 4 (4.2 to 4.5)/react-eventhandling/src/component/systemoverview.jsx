function Button() {
    const handleClick = (event) => {
        console.log('SyntheticEvent:', event);
        console.log('Native Event:', event.nativeEvent);
        console.log('Event Type:', event.type);
        console.log('Target Element:', event.target);
    };

    return <button onClick={handleClick}>Click Me</button>
}

export default Button;

{/* <button onClick={() => console.log('clicked')}>Click</button>


<button onClick={handleClick}>Click</button>


<button onClick={() => handleClick('parameter')}>Click</button>


<button onClick={this.handleClick.bind(this)}>Click</button> */}