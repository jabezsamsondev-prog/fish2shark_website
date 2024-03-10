
import { Toaster } from "react-hot-toast";

export default function AppToaster() {
  return (
    <Toaster
    position="bottom-center"
    reverseOrder={false}
    containerClassName=""
    containerStyle={{}}
    toastOptions={{
      // Define default options

      // Default options for specific types
      loading: {
        theme: {
          primary: "green",
          secondary: "black",
        },
        style: {
          background: "#363636",
          color: "#fff",
          width: "100%",
        },
      },
      success: {
        duration: 3000,
        theme: {
          primary: "green",
          secondary: "black",
        },
        style: {
          background: "#363636",
          color: "#fff",
          width: "100%",
        },
      },
      error: {
        duration: 3000,
        theme: {
          primary: "green",
          secondary: "black",
        },
        style: {
          background: "#363636",
          color: "#fff",
          width: "100%",
        },
      },
    }}
  />
  )
}
