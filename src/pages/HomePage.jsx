import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const HomePage = () => {
  const { user } = useContext(AuthContext);

  return <div>{user ? <h1>{user.username}</h1> : <h1>Pls authenticate</h1>}</div>;
};

export default HomePage;
