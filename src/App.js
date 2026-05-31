import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import UserHomePage from './Components/UserHomePage';
import AdminHomePage from './Components/AdminHomePage';
import Movie from './Components/Movie';
import Theater from './Components/Theater';
import Showdetails from './Components/Showdetails';
import AllMovies from './Components/AllMovies';
import UpdateMovie from './Components/UpdateMovie';
import AllTheaters from './Components/AllTheaters';
import UpdateTheater from './Components/UpdateTheater';
import AllShowdetails from './Components/AllShowdetails';
import Auditoriumdetails from './Components/Auditoriumdetails';


function App() {
  return (
    <Router>
      <div className='App'>
        <Routes>
          <Route path='/' element={<UserHomePage/>}/>
          <Route path='/admin' element={<AdminHomePage/>}/>
          <Route path='/admin/addMovie' element={<Movie/>}/>
          <Route path='/admin/addTheater' element={<Theater/>}/>
          <Route path='/admin/addShow' element={<Showdetails/>}/>
          <Route path='/admin/allMovies' element={<AllMovies/>}/>
          <Route path='/admin/updateMovie/:movieid' element={<UpdateMovie/>}/>
          <Route path='/admin/allTheaters' element={<AllTheaters/>}/>
          <Route path='/admin/updateTheater/:theaterid' element={<UpdateTheater/>}/>
          <Route path='/allShowdetails' element={<AllShowdetails/>}/>
          <Route path='/auditoriumdetails/:showid' element={<Auditoriumdetails/>}/>
        </Routes>
      </div>
    </Router>
    
  );
}

export default App;
