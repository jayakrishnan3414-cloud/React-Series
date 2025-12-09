import React, { useEffect, useState} from 'react'
import './Banner.css';
import { API_KEY ,image_Url} from '../../constants/constants.js';
import axios from '../../axios';
function Banner() {
  const [movie,setMovie]=useState([])
 useEffect(()=>{
  axios.get(`trending/all/week?api_key=${API_KEY}&language=en-US`).then((response)=>{
    console.log(response.data.results[0]);
    setMovie(response.data.results[1])
  });

      return(()=>{
    console.log("Clean UP")
  });
  
 },[])
  return (
    
    <div  style={{backgroundImage: `url(${image_Url+movie.backdrop_path})`}} className='banner'>
      <div className='content'>
        <h1 className='title'>{movie.name}</h1>
        <div className='banner-buttons'>
            <button className='button'>Play </button>
            <button className='button'>My List </button>
        </div>
        <h1 className='description'>{movie.overview}</h1>
      </div>
      <div className="fade"></div>
    </div>
  )
}

export default Banner
