import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home.jsx'
import AddPost from './pages/AddPost.jsx'
import Post from './pages/Post.jsx'



const router = createBrowserRouter([
  {
    path : '/',
    element : <App/>,
    children : [
      {
        path : '/',
        element : <Home/>
      },
      {
        path : '/add-post',
        element : <AddPost/>
      },
      {
        path : '/post/:slug',
        element : <Post/>
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
