// import { useEffect, useState } from "react"
import { useLoaderData } from 'react-router'

function Github() {

  const data = useLoaderData()

  // const [data, setData] = useState([])
  // useEffect(() => {
  //   fetch('https://api.github.com/users/pandey-9267')
  //     .then(response => response.json())
  //     .then(data => {
  //       console.log(data);
  //       setData(data)
  //     })
  // }, [])

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      Github Followers: {data.followers ?? "Loading..."}
      {data.avatar_url && (
        <img src={data.avatar_url} alt="Github Profile Picture" width={300} />
      )}
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/pandey-9267')
  return response.json()
}