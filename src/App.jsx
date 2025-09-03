import { useQuery } from "@tanstack/react-query";

const POSTS = [
  { id: 1, title: "Post 1" },
  { id: 2, title: "Post 2" },
]

// queryKey for different types of url
// /posts     => ["posts"]
// /posts/1   => ["posts", post.id]
// /posts?authorId=1   => ["posts", { authorId: 1 }]
// /posts/2/comments   => ["posts", post.id, "comments"]

function App(){
  const postsQuery = useQuery({
    queryKey: ["posts"],
    // you can also get "queryKey" directly by destructing the array, {queryKey}
    queryFn: (obj) => 
      wait(1000).then(()=>{
        console.log(obj)
        // this obj have data including "queryKey" which we use a lot
        return [...POSTS]
      }),
    // queryFn: () => Promise.reject("Error!")
  })

  // useful properties
  // postsQuery.data
  // postsQuery.error
  // postsQuery.status === "error" | "pending" | "success" 
  // postsQuery.isError
  // postsQuery.isLoading
  // postsQuery.isSuccess and so on

  if(postsQuery.isLoading) return <h1>Loading...</h1>
  if(postsQuery.isError) {
    return <pre>{JSON.stringify(postsQuery.error)}</pre>
  }

  return (
    <div>
      {postsQuery.data.map(post => {
        return <div key={post.id}>{post.title}</div>
      })}
    </div>
  )
}

function wait(duration) {
  return new Promise(resolve => setTimeout(resolve, duration));
}

export default App;