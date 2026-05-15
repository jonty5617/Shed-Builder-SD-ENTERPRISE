import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      username === "admin" &&
      password === "123456"
    ) {
localStorage.setItem("isAdmin", "true");

window.location.href = "/admin";

    } else {

      alert("Invalid credentials");

    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md"
      >

        <h1 className="text-4xl font-bold mb-8 text-center text-blue-900" >
          Admin Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl border"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl border"
        />

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-lg font-semibold"
        >
          Login
        </button>
<a
href="/"
className="w-full mt-5 bg-gray-200 hover:bg-blue-900 text-white py-3 rounded-xl font-semibold block text-center transition"

>

Go Back </a>
      </form>


    </div>
    
  );
}
