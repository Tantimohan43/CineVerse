import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import ProtectedRoute from './routes/ProtectedRoute'

import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from './components/header/Header';
import Home from './pages/home/home';
import MovieList from './components/movieList/movieList';
import Movie from './pages/movieDetail/movie';
import AccountProvider from './components/context/AccountProvider';
import UserRegistration from './pages/home/userRegistration';
import Login from './pages/home/Login';
import { IsLoggedInProvider } from './components/context/IsLoggedInContext';


const App = () => {


  return (
    <div className="App">
      <AccountProvider>
        <IsLoggedInProvider>
          <BrowserRouter>
            <Header />
            <Routes>
              <Route index element={<Home />}></Route>




              {/* <Route path="movie/:id" element={<ProtectedRoute element={<Movie />}/>}/> */}

              <Route element={<ProtectedRoute />}>
                <Route path="movie/:id" element={<Movie />} />
              </Route>

              <Route path="movies/:type" element={<MovieList />}></Route>
              {/* adding register and login page */}
              <Route path="register" element={<UserRegistration />}></Route>
              <Route path="login" element={<Login />}></Route>

              <Route path="/*" element={<h1>Error Page</h1>}></Route>
            </Routes>
          </BrowserRouter>
        </IsLoggedInProvider>
      </AccountProvider>
    </div>
  );
}

export default App;
