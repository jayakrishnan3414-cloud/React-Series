import React, { useEffect, useState } from 'react'
import './RowPost.css'
import YouTube from 'react-youtube'
import axios from '../../axios'
import { API_KEY, image_Url } from '../../constants/constants'

function RowPost(props) {
  const [row, setRow] = useState([])
  const [url,setUrl]=useState('')

  useEffect(() => {
    axios.get(props.url)
      .then(response => {
        console.log(response.data)
        setRow(response.data.results)
      })
      .catch(err => {
        alert("Network Error")
      })
  }, [props.url])

  const opts = {
    height: '390',
    width: '100%',
    playerVars: {
      autoplay: 1,
    }
  }

 const movieid = (id) => {
  console.log(id);
  axios
    .get(`/movie/${id}/videos?api_key=${API_KEY}&language=en-US`)
    .then((response) => {
      if(response.data.results.length!==0){
        setUrl(response.data.results[0])
      }
      else{
        console.log("Trailer Not Available");
      }
    })
    .catch(() => {
      alert("Network Error");
    });
};

  return (
    <div className="row">
      <h2 style={{ color: 'white' }}>{props.title}</h2>

      <div className="posters">
        {row.map(obj => (
          <img
            onClick={()=>movieid(obj.id)}
            className={props.isSmall ? 'smallposter' : 'poster'}
            src={image_Url + obj.backdrop_path}
            alt=""
          />
        ))}
      </div>

      { url && <YouTube opts={opts} videoId={url.key} />}
    </div>
  )
}

export default RowPost
