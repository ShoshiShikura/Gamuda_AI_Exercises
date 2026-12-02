import {useState} from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

function Dashboard() {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [notifications, setNotifications] = useState([]);

    const login = async () => {
        setIsLoading(true);
        setError(null);

        try {
            // Simulate
            await new Promise(resolve => setTimeout(resolve, 2000));

            if(Math.random() > 0.3) {
                setUser({
                    id: 1,
                    name: 'John Doe',
                    role: 'admin',
                    avatar: 'https:/via.placeholder.com/50'
                });
            } else {
                throw new Error('Login failed. Please try again.');
                
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setNotifications([]);
        setError(null);
    };

    const dismissNotification = (id) => {
        setNotifications(prev => prev.filter(notif => notif.id !== id));
    };


    return (
        <div>
            <header>
                <h1>Dashboard</h1>
                { user ? (
                    <div className='user-info'>
                        <img src={user.avatar} alt="Avatar" />
                        <span>Welcome, {user.name}</span>
                        <button onClick={logout}>Logout</button>
                    </div>    
                ) : (
                    <button onClick={login} disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Login'}
                    </button>
            )}
            </header>

            <main>
                {error && (
                    <div className='error-banner'>
                        <p>{error}</p>
                        <button onClick={() => setError(null)}>x</button>
                        <DotLottieReact
                        src='https://lottie.host/3f333c71-f87c-4781-8d95-1142a4a40cbe/xxjCWtTubP.json'
                        loop
                        autoplay
                        style={{width: "150px", height: "150px"}}
                        />
                    </div>
                )}

                {isLoading && (
                    <div>
                        <DotLottieReact
                        src='https://lottie.host/0b3d3533-a9a1-4b74-8ced-54088ed87701/IERn6Jq6QA.json'
                        loop
                        autoplay
                        style={{width: "150px", height: "150px"}}
                        />
                    </div>
                )}

                {user ? (
                    <div className='dashboard-content'>
                        <h2>Welcome to your dashboard, {user.name}!</h2>

                        {user.role === 'admin' && (
                            <div className='admin-panel'>
                                <h3>Admin Control</h3>
                                <button>Manage Users</button>
                                <button>View Analytics</button>
                                <button>System Settings</button>
                    </div>
                        )}

                        {notifications.length > 0 && (
                            <div className='notifications'>
                                <h3>Notifications ({notifications.length})</h3>
                                {notifications.map(notification => (
                                    <div
                                    key={notification.id}
                                    className={`notification ${notification.type}`}
                                    >
                                    <span>{notification.message}</span>
                                    <button onClick={() => dismissNotification(notification.id)}>
                                        x
                                    </button>
                            </div>   
                                ))}
                    </div>
                        )}

                        {notifications.length === 0 && (
                            <p>No new notifications</p>

                        )}
                        </div>
                ) : (
                    !isLoading && !error && (
                        <div className='welcome-message'>
                            <h2>Please log in to access your dashboard</h2>
                            <p>Click the login button to get started </p>
                        </div>
                    )
                )}
            </main>
        </div>
    ) 
}

export default Dashboard;