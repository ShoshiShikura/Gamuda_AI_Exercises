function EventDemo() {
    const handleEvent = (e) => {

        e.preventDefault();

        e.stopPropagation();

        console.log('Event Type:', e.type);
        console.log('Target:', e.target);
        console.log('Current Target:', e.currentTarget);
        console.log('Key Pressed:', e.key);
        console.log('Mouse Button:', e.button);
    };
    return <input onKeyDown={handleEvent}/>;
}

export default EventDemo;