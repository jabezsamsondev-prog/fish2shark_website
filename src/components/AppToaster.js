import { Toaster } from "react-hot-toast";

export default function AppToaster() {
  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      containerClassName="custom-toast"
      containerStyle={{}}
      toastOptions={{
        // Define default options
        top: "3rem",

        // Default options for specific types
        loading: {
          theme: {
            primary: "green",
            secondary: "black",
          },
          style: {
            background: "#fff",
            color: "#212121",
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
            background: "#fff",
            color: "teal",
            width: "100%",
            fontSize: "16px",
            fontFamily: "PublicSans-SemiBold",
          },
        },
        error: {
          duration: 3000,
          theme: {
            primary: "green",
            secondary: "black",
          },
          style: {
            background: "#fff",
            color: "#f10b0b",
            width: "100%",
            fontSize: "16px",
            fontFamily: "PublicSans-SemiBold",
          },
        },
      }}
    />
  );
}
