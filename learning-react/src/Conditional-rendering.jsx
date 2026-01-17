import App from "./Displaying-Data.jsx";
export default function ConditionalRenderingExample({ isLoggedIn }) {
  //! Method 1: Using If-Else StatementF
  // let content;
  // if(isLoggedIn){
  //   content = <App />;
  // }else{
  //   content = <h1>Please log in to continue...</h1>;
  // }
  return (
    // ! Method 2: Using Ternary Operator
    //   <div>
    //     {isLoggedIn ? <App /> : <h1>Please log in to continue...</h1>}
    //   </div>
    // ! Method 3: Using Logical && Operator
    <div>{isLoggedIn && <App />}</div>
  );
}
