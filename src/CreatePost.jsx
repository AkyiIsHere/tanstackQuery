import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRef } from 'react'
import { createPost } from './api/posts'
import Post from './Post'


export default function CreatePost({setCurrentPage}) {
    const titleRef = useRef()
    const bodyRef = useRef()
    const queryClient = useQueryClient()
    const createPostMutation = useMutation({
        mutationFn: createPost,
        onSuccess: (data) => {
            //By default, after mutation the data we mutate is not in the cache, that why it need to refetch the data again
            //But we can insert that data into cache manually and display without needing to watit for the refetch data
            queryClient.setQueryData(["posts", data.id], data) 
            // you can also change or work with the old data from the second argument like
            // queryClient.setQueryData(["posts", data.id], (oldData)=>{blah blah blah})


            // queryClient.invalidateQueries(["posts"]) // this will invalidate every arrays start with "posts" in it.
            queryClient.invalidateQueries(["posts"], {exact: true}) // This will only invalidate the "posts" query.
            setCurrentPage(<Post id={data.id}/>)
        }
    })

    // const createPostMutation = useMutation({
    //     // mutationFn: variables => {
    //     //     createPost(variables)
    //     //     console.log(variables)
    //     // }, is the same as
    //     mutationFn: createPost,

    //     // onSuccess: (data, variables, context) => {}
    //     // onError: (error, variables, context) => {}
    //     // onSettled: (data, error, variables, context) => {} // like finaaly in the promise

    //     //get called before mutation fun above and this is generally where you're going to set your context
    //     onMutate: (variables) => {
    //         return {hi: "Bye"}
    //     },

    //     onSuccess: (data, variables, context) => {
    //         console.log(context)
    //     },

    //     //By default, mutation don't retry if the mutation failed, it is good because there won't a case where 7 posts or more are creaetd because of retry
    //     // retry: 3,
    // })

    // createPostMutation.data // if the api return data    
    // createPostMutation.error
    // createPostMutation.status === 'error' || 'idle' || "pending" || 'success' 
    // createPostMutation.isSuccess 

    // createPostMutation.mutateAsync().then(()=>{}) // Async version 

    function handleSubmit(e) {
        e.preventDefault()
        createPostMutation.mutate({
            title: titleRef.current.value,
            body: bodyRef.current.value,
        })
    }

  return (
    <div>
        {createPostMutation.isError && JSON.stringify(createPostMutation.error)}
        <h1>Create Post</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="title">Title</label>
                <input type="text" id="title" ref={titleRef}/>
            </div>
            <div>
                <label htmlFor="body">Body</label>
                <input type="text" id="body" ref={bodyRef}/>
            </div>
            <button disabled={createPostMutation.isPending}>
                {createPostMutation.isPending ? "Loading..." : "Creat"}
            </button>
        </form>
    </div>
  )
}
