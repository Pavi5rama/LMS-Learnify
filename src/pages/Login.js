import React from "react";

function Login() {
  return (
    <div className="page">
      <h1>Login</h1>
      <form className="login-form">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button className="btn">Login</button>
      </form>
    </div>
  );
}

export default Login;
