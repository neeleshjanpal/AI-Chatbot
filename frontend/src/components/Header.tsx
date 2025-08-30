import { AppBar } from '@mui/material';
import { Toolbar } from '@mui/material';
import Logo from './shared/Logo';
import { useAuth } from '../context/AuthContext';
import NavigationLink from './shared/NavigationLink';
import { useLocation } from 'react-router-dom';


const Header = () => {
  const auth = useAuth();
  const location = useLocation();
  return (
    <AppBar sx={{ bgcolor: "transparent", position: "static", boxShadow: "none" }}>
      <Toolbar sx={{ display: "flex" }}>
        <Logo />
        <div>
          {auth?.isLoggedIn ? ( <>
            { location.pathname == '/chat' ? (
              <>
              <NavigationLink bg="#00fffc"
              to="/"
              text="Home"
              textcolor="black"
              />
              <NavigationLink bg="#51538f"
              to="/"
              text="Logout"
              textcolor="white"
              onclick={auth.logout}
              />
              </>
            ) 
            : (
              <>
              <NavigationLink bg="#00fffc"
              to="/chat"
              text="Go To Chat"
              textcolor="black"
              />
              <NavigationLink bg="#51538f"
              to="/"
              text="Logout"
              textcolor="white"
              onclick={auth.logout}
              />
              </>
            )}
            </>
          ) : (
            <>
              <NavigationLink bg="#00fffc"
              to="/login"
              text="Login"
              textcolor="black"
              />
              <NavigationLink bg="#51538f"
              to="/signup"
              text="Signup"
              textcolor="white"
              />
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  )
}

export default Header;
