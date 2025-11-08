import React, { useState } from "react";
import useStore from "./useStore";


function Signup() {
  const addUser = useStore((s) => s.addUser);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div >
      <h1>Sign Up</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const n = name.trim();
          const em = email.trim();
          if (!n || !em) return alert("Please enter name and email");
          addUser({ name: n, email: em }); 
        }}
      >
        <div >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            
          />
        </div><br></br>

        <div >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            
          />
        </div><br></br>

        <div >
          <button type="submit" className="button">Sign Up</button>
          <button
            type="button"
            onClick={() => {
              setName("");
              setEmail("");
            }}
          >
            Clear
          </button>
        </div>
      </form>
      
    </div>
  );
}

function Profile() {
  const currentId = useStore((s) => s.currentId);
  const users = useStore((s) => s.users);
  const signOut = useStore((s) => s.signOut);

  const user = users.find((u) => u.id === currentId) ?? null;

  if (!user) {
   
    return (
      <div >
        <p>No user found.</p>
        <button onClick={() => signOut()}>Back</button>
      </div>
    );
  }

  return (
    <div >
      <h1>Welcome, {user.name}!</h1>
      <div >
        <strong>Name:</strong> <div>{user.name}</div>
      </div>
      <div >
        <strong>Email:</strong> <div>{user.email}</div>
      </div>

      <div >
        <button onClick={() => signOut()}>Sign Out</button>
        <button
          onClick={() => {
            
            navigator.clipboard?.writeText(`${user.name} <${user.email}>`);
            alert("Copied to clipboard");
          }}
        >
          Copy Info
        </button>
      </div>

      <div >
        <h3>All signed up users</h3>
        <ul >
          {users.map((u) => (
            <li key={u.id}>
              {u.name} — {u.email} {u.id === currentId ? " (you)" : ""}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function App() {
  const currentId = useStore((s) => s.currentId);

  
  return currentId ? <Profile /> : <Signup />;
}
