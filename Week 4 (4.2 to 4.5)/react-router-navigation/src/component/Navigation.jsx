import { NavLink } from "react-router-dom";

function Navigation() {
    return (
        <nav>
        <ul>
            {/* <li>
            <NavLink
                to="/user-profile?id=123&category=tech"
                className={({ isActive }) => (isActive ? "active" : '')}
            >
                User Profile (ID 123, Tech)
            </NavLink>
            </li>
            <li>
            <NavLink
                to="/user-profile?id=456&category=sports"
                className={({ isActive }) => (isActive ? "active" : '')}
            >
                User Profile (ID 456, Sports)
            </NavLink>
            </li>
            <li>
            <NavLink
                to="/user-profile?id=789&category=news"
                className={({ isActive }) => (isActive ? "active" : '')}
            >
                User Profile (ID 789, News)
            </NavLink>
            </li>
            <li>
            <NavLink
                to="/user-profile?id=999"
                className={({ isActive }) => (isActive ? "active" : '')}
            >
                User Profile (ID 999)
            </NavLink>
            </li>
            <li>
            <NavLink
                to="/user-profile?category=gaming"
                className={({ isActive }) => (isActive ? "active" : '')}
            >
                User Profile (Gaming)
            </NavLink>
        </li> */}

        {/* <li>
                    <NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>
                        Contact
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/userprofile" className={({isActive}) => isActive ? 'active' : ''}>
                        User Profile
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/userprofile/1" className={({isActive}) => isActive ? 'active' : ''}>
                        User Profile (User 1)
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/userprofile/2" className={({isActive}) => isActive ? 'active' : ''}>
                        User Profile (User 2)
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/userprofile/3" className={({isActive}) => isActive ? 'active' : ''}>
                        User Profile (User 3)
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/search" className={({isActive}) => isActive ? 'active' : ''}>
                        Search
                    </NavLink>
                </li> */}
            <li>
                <NavLink to="/" className={({ isActive }) => (isActive ? "active" : '')}>
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : '')}>
                    Nested Route Example: Dashboard
                </NavLink>
            </li>
            <li>
                <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : '')}>
                    Admin
                </NavLink>
            </li>
            <li>
                <NavLink to="/overview" className={({ isActive }) => (isActive ? "active" : '')}>
                    Overview
                </NavLink>
            </li>
            <li>
                <NavLink to="/settings" className={({ isActive }) => (isActive ? "active" : '')}>
                    Settings
                </NavLink>
            </li>
        </ul>
        </nav>
    );
}

export default Navigation;
