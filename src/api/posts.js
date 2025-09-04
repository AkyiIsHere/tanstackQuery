import axios from "axios";

export function getPosts() {
  return axios
    .get("http://localhost:3000/posts", { params: { _sort: "title" } })
    .then((res) => res.data);
}

export function getPost(id) {
  return axios.get(`http://localhost:3000/posts/${id}`).then(res=> res.data);
}

// URL params
// Sorting => url?_sort =title&_order=asc
// Filtering => url?category=electronic&price_gte=100
// Pagination => url?_page=2&_limit=10
// Searching => url?q=laptop
