import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPostsPaginated } from "./api/posts";

//   //*** Old version(V4) ***//
// export default function PostListPaginated() {
//   const [page, setPage] = useState(1);

//   //* keepPreviousData has been deprecated and isPreiousData flag have been removed
//   // you can use placeholderData to mimic previous-data behavior.
//   const { status, error, data, isPreviousData } = useQuery({
//     queryKey: ["posts", { page }],
//     keepPreviousData: true, // if we click next and while loading the next data, the page will show the previous data until the next data is ready
//     queryFn: () => getPostsPaginated(page),
//   });

//   if (status === "loading") return <h1>Loading...</h1>;
//   if (status === "error") return <h1>{JSON.stringify(error)}</h1>;
// //   isPreviousData is to show if the page is still showing the previous data while loading the next data

//   return (
//     <>
//         <h1>
//             Post List Paginated
//             <br />
//             <small>{isPreviousData}</small>
//             <small>{isPreviousData && "Previous Data"}</small>
//         </h1>
//         {data.posts.map(post => (
//             <div key={post.id}>{post.title}</div>
//         ))}
//         {data.previousPage && (
//             <button onClick={() => setPage(data.previousPage)}>Previous</button>
//         )}{" "}
//         {data.nextPage && (
//             <button onClick={() => setPage(data.nextPage)}>Next</button>
//         )}
//     </>
//   )
// }


//*** Updated version(v5) ***/
export default function PostListPaginated() {
    const [page, setPage] = useState(1)

    const {data, error, status, isPlaceholderData} = useQuery({
        queryKey: ["posts", {page}],
        queryFn: () => getPostsPaginated(page),
        placeholderData: (prev) => prev, // reuse the old data as the placeholder
    })

    if(status === "pending") return <h1>Loading...</h1>
    if(status === "error") return <h1>{JSON.stringify(error)}</h1>

    
    return (
        <>
            <h1>
                Post List Paginated
                <br />
                <small>{isPlaceholderData && "Previous Data"}</small>
            </h1>
            {data.posts.map(post => (
                <div key={post.id}>{post.title}</div>
            ))}
            {data.previousPage && (
                <button onClick={()=>setPage(data.previousPage)}>Previous</button>
            )}
            {data.nextPage && (
                <button onClick={()=>setPage(data.nextPage)}>Next</button>
            )}
        </>
    )
}