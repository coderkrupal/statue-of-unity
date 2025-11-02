import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Gallery(){
  const [images, setImages] = useState([])

  useEffect(()=>{
    axios.get('/api/gallery')
      .then(res=>setImages(res.data))
      .catch(err=>console.log(err))
  },[])

  return (
    <div className="container">
      <h2>Gallery</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:12}}>
        {images.length === 0 && <div className="card">No images yet. Use backend to add images to /public/images and the API will list them.</div>}
        {images.map((img,i)=>(
          <div key={i} className="card">
            <img src={img} alt={'photo-'+i} style={{width:'100%',borderRadius:6}}/>
          </div>
        ))}
      </div>
    </div>
  )
}
