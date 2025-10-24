import Login from './pages/Login/Login';
import './index.css';
import { useQuery, useMutation, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PageRoutes from './routes/Routes';
function App() {
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  }
});
  // return (
  //   <>
  //    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
  //       <Login />
  //     </div>
  //   </>
  // )

  return (<>
   <QueryClientProvider client={queryClient}>
     <PageRoutes />
   </QueryClientProvider>
  </>)
}

export default App
