import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ViewStory from './viewStory.jsx'
import { createBrowserRouter,RouterProvider} from 'react-router-dom'

const router = createBrowserRouter(
  [{
    path:'/',
    element: <App/>
  },{
  path: '/viewstory/:id',
  element: <ViewStory/>
}

]
)

createRoot(document.getElementById('root')).render(
 
   <RouterProvider router={router}/>
)
