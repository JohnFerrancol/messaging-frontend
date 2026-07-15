import { useContext } from 'react';
import AuthContext from '../../context/AuthContext';
import { useNavigate } from 'react-router';
import NavLink from './NavLink';
import { FaBook, FaUser } from 'react-icons/fa';

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);

  const navigate = useNavigate();
  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="flex flex-col justify-start gap-4 px-8 py-10 bg-[#0BD953] shadow-xl text-white h-screen">
      <NavLink
        route="/"
        content={
          <button className="font-bold text-3xl hover:cursor-pointer flex items-center gap-3">
            <FaBook className="text-white" size={40} />
            <span>Odin Message</span>
          </button>
        }
      ></NavLink>

      {user ? (
        <div className="flex flex-col gap-4">
          <div className="flex gap-2 items-center">
            <FaUser className="text-white" size={20} />
            <p className="text-xl font-semibold">{user.username}</p>
          </div>

          <button
            className="text-xl text-left font-semibold cursor-pointer hover:underline"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <NavLink route="/register" content="Register" className="hover:underline text-xl" />
          <NavLink route="/login" content="Log In" className="hover:underline text-xl" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
