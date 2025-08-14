import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function ViewStory() {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/story?id=${id}`)
      .then((res) => res.json())
      .then((data) => setStory(data[0]))
      .catch((err) => console.error(err));
  }, [id]);

  if (!story) return <p>Loading...</p>;

  return (
    <div>
      <h2>{story.user.username}</h2>
      <img src={story.image} alt="Story" />
    </div>
  )
}

export default ViewStory
