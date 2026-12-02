import { useEffect, useState } from "react";

function LifecycleDemo({ userId }) {
// Initially, 'user' is set to null (no user data yet)
const [user, setUser] = useState(null);

// Mock fetch function
// async means it works asynchronously (it waits for data to load)
const fetchUser = async (id) => {
try {
// fetch user data from a free fake API
const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
const data = await response.json();

// save the user data into the 'user' state variable
setUser(data);
} catch (error) {
// if got error (e.g., no internet), print in console
console.error("Failed to fetch user:", error);
}
};

// Mount: Setup
// when the component first appears on the screen
useEffect(() => {
console.log('Component mounted'); // Runs once when the component loads

// Cleanup function (unmount)
// runs when the component is removed from the screen
return () => {
console.log('Component unmounted');
};
}, []);
// empty array [] means this effect runs only once (when mounted/unmounted)

// Update: When userId changes
useEffect(() => {
console.log('UserId changed:', userId);

// Whenever userId changes, call fetchUser to load the new user data
fetchUser(userId);
}, [userId]);
// This effect will run every time the value of 'userId' changes

// Update: When user data changes
useEffect(() => {

// only run this part if user data is available
if (user) {
console.log('User data updated:', user);

// change the tab title in the browser to show the user's name
document.title = `Profile: ${user.name}`;
}
}, [user]);
// This effect runs every time the 'user' state changes (after fetching new data)

// If user data exists, then show the user's name
// else, show "Loading..."
return <div>{user ? user.name : 'Loading...'}</div>;
}

export default LifecycleDemo;