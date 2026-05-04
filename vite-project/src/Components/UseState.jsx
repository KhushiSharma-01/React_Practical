import React ,{UseState} from 'react'

export function App(){
  const [Liked ,setLiked] = useState(false);

  return (
    <div>
      <h1>{Liked}</h1>
      <button onclick={()=>setLiked(!Liked)} >Like</button>
      {liked?"red heart" :"white heart"}
    </div>
  )
}

export default UseState