import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const POSTS = [
  { id: 1, title: "Post 1" },
  { id: 2, title: "Post 2" },
]

function App(){

  // calling the same QueryClient we created on main
  const queryClient = useQueryClient();

  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: () => wait(1000).then(()=>[...POSTS]),
    // queryFn: () => Promise.reject("Error!")
  })

  const newPostMutation = useMutation({
    // mutation fun can only have one single value or obj argument
    mutationFn: (title)=>{
      return wait(1000).then(()=>{
        POSTS.push({id: crypto.randomUUID(), title})
      })
    },

    // without this the mutation happen underly and the current state is not updated. That's why we need to invalidate or refetch the state to get the updated state
    onSuccess: ()=>{
      queryClient.invalidateQueries(["posts"])
    },
  })

  if(postsQuery.isLoading) return <h1>Loading...</h1>
  if(postsQuery.isError) {
    return <pre>{JSON.stringify(postsQuery.error)}</pre>
  }

  return (
    <div>
      {postsQuery.data.map(post => {
        return <div key={post.id}>{post.title}</div>
      })}
      {/* to disable the btn when mutating. and using mutate fun from useMutation() to called the mutation fun*/}
      <button disabled={newPostMutation.isPending} onClick={()=>{newPostMutation.mutate("New Post")}}>Add New Post</button>
    </div>
  )
}

function wait(duration) {
  return new Promise(resolve => setTimeout(resolve, duration));
}

export default App;