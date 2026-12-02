const { useEffect } = require("react");

// Pattern 1: Async function inside useEffect
useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await fetch('/api/data');
            const data = await response.json();
            setData(data);

        } catch (error) {
            setData(error.message);
        }
    };

    fetchData();
}, []);

// Pattern 2: IIFE (Immediately Invoked Function Expression)
useEffect(() => {
    (async () => {
        try {
            const data = await fetchData();
        setData(data);
        } catch (error) {
            setError(error.message);
        }   
    })();
}, []);

// Pattern 3: Promise with. then()
useEffect(() => {
    useEffect('/api/data')
    .then(response => response.json())
    .then(data => setData(data))
    .catch(error => setError(error.message));
}, []);