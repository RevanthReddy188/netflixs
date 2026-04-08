// import { useState } from "react";

// // MENU
// function Menu({ user, onlogout, setPage, page }) {
//   const pages = ["Home", "Profile", "Dashboard", "Settings"];

//   return (
//     <div style={menuStyles.navbar}>
//       <div style={menuStyles.logo}>My APP</div>

//       <div style={menuStyles.links}>
//         {pages.map((item) => (
//           <span
//             key={item}
//             style={page === item ? menuStyles.activateLink : {}}
//             onClick={() => setPage(item)}
//           >
//             {item}
//           </span>
//         ))}
//       </div>

//       <button style={menuStyles.logoutBtn} onClick={onlogout}>
//         Logout
//       </button>
//     </div>
//   );
// }

// // PAGE CONTENT
// function PageContent({ user, page }) {
//   const pagesContent = {
//     Home: {
//       heading: `Welcome Home, ${user}! 🎉`,
//       text: "This is your personal hub. Explore updates, check your dashboard, and enjoy your journey! 🌟",
//     },
//     Profile: {
//       heading: "Your Profile 🧑",
//       text: `Username: ${user}\nManage your account, update info, and personalize your profile.`,
//     },
//     Dashboard: {
//       heading: "Dashboard Overview 📊",
//       text: "Track your activity, view progress, and get insights here.",
//     },
//     Settings: {
//       heading: "Settings ⚙️",
//       text: "Adjust your preferences, notifications, and security settings here.",
//     },
//   };

//   const content = pagesContent[page];

//   return (
//     <div style={{ color: "white", textAlign: "center" }}>
//       <h2>{content.heading}</h2>
//       <p style={{ whiteSpace: "pre-line" }}>{content.text}</p>
//     </div>
//   );
// }

// export default function App() {
//   const [isLogin, setIsLogin] = useState(true);

//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [confirmEmail, setConfirmEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [loggedUser, setLoggedUser] = useState("");
//   const [page, setPage] = useState("Home");

//   // SIGNUP
//   const handleSignup = async (e) => {
//     e.preventDefault();

//     if (email !== confirmEmail) {
//       alert("Emails do not match");
//       return;
//     }

//     const res = await fetch("http://localhost:5000/signup", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ username, password }),
//     });

//     const data = await res.json();
//     alert(data.message);

//     if (data.message === "Signup successful") {
//       setIsLogin(true);
//     }
//   };

//   // LOGIN
//   const handleLogin = async (e) => {
//     e.preventDefault();

//     const res = await fetch("http://localhost:5000/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ username, password }),
//     });

//     const data = await res.json();

//     if (data.message === "Login success") {
//       setLoggedUser(username);
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   // LOGOUT
//   const handleLogout = () => {
//     setLoggedUser("");
//   };

//   // AFTER LOGIN
//   if (loggedUser) {
//     return (
//       <>
//         <Menu user={loggedUser} onlogout={handleLogout} setPage={setPage} page={page} />

//         <div style={styles.container}>
//           <div style={styles.card}>
//             <PageContent page={page} user={loggedUser} />

//             <button style={styles.button} onClick={handleLogout}>
//               Logout
//             </button>
//           </div>
//         </div>
//       </>
//     );
//   }

//   // LOGIN / SIGNUP UI
//   return (
//     <div style={styles.container}>
//       <div
//         style={{
//           ...styles.card,
//           transform: isLogin ? "scale(1)" : "scale(1.04)",
//         }}
//       >
//         <h2 style={{ color: "white" }}>
//           {isLogin ? "Login" : "Create Account"}
//         </h2>

//         <form onSubmit={isLogin ? handleLogin : handleSignup}>
//           <input
//             type="text"
//             value={username}
//             placeholder="Username"
//             style={styles.input}
//             onChange={(e) => setUsername(e.target.value)}
//           />

//           {!isLogin && (
//             <>
//               <input
//                 type="email"
//                 placeholder="Email"
//                 value={email}
//                 style={styles.input}
//                 onChange={(e) => setEmail(e.target.value)}
//               />

//               <input
//                 type="email"
//                 placeholder="Confirm Email"
//                 value={confirmEmail}
//                 style={styles.input}
//                 onChange={(e) => setConfirmEmail(e.target.value)}
//               />
//             </>
//           )}

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             style={styles.input}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button type="submit" style={styles.button}>
//             {isLogin ? "Login" : "Signup"}
//           </button>
//         </form>

//         <p style={{ color: "white", marginTop: "10px" }}>
//           {isLogin ? "No account?" : "Already have account?"}

//           <span style={styles.link} onClick={() => setIsLogin(!isLogin)}>
//             {isLogin ? " Signup" : " Login"}
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

// // STYLES
// const styles = {
//   container: {
//     width: "100vw",
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     fontFamily: "Arial",
//     backgroundColor: "#000",
//     backgroundImage:
//       "url('https://wallpapers.com/images/featured/netflix-background-gs7hjuwvv2g0e9fj.jpg')",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//   },

//   card: {
//     padding: "35px",
//     width: "320px",
//     borderRadius: "10px",
//     textAlign: "center",
//     background: "rgba(0,0,0,0.65)",
//     backdropFilter: "blur(8px)",
//     transition: "all 0.4s ease",
//   },

//   input: {
//     borderRadius: "10px",
//     border: "1px solid #0c0c0c",
//     background: "#0b0b0b",
//     marginTop: "10px",
//     width: "100%",
//     color: "white",
//     padding: "10px",
//   },

//   button: {
//     borderRadius: "10px",
//     color: "red",
//     marginTop: "10px",
//     padding: "12px",
//     width: "100%",
//     cursor: "pointer",
//   },

//   link: {
//     color: "#c42727",
//     cursor: "pointer",
//   },
// };

// const menuStyles = {
//   navbar: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     color: "white",
//     width: "100%",
//     padding: "20px",
//     height: "30px",
//     background: "#000",
//   },

//   logo: {
//     fontSize: "22px",
//     color: "#e50914",
//     fontWeight: "bold",
//   },

//   links: {
//     display: "flex",
//     gap: "40px",
//   },

//   activateLink: {
//     color: "#f63333",
//     fontWeight: "bold",
//     borderBottom: "3px solid #ff3d00",
//     paddingBottom: "3px",
//   },

//   logoutBtn: {
//     padding: "8px 12px",
//     cursor: "pointer",
//   },
// };



// =======================================


import { useState } from "react";


function Menu({ user, onLogout, setPage, page }) {
  const pages = ["Home", "Profile", "Dashboard", "Settings"];

  return (
    <div style={menuStyles.navbar}>

      <div style={menuStyles.logo}>MyApp</div>

      <div style={menuStyles.links}>
        {pages.map((item) => (
          <span
            key={item}
            style={page === item ? menuStyles.activeLink : {}}
            onClick={() => setPage(item)}
          >
            {item}
          </span>

        ))}
      </div>

      <button
        style={menuStyles.logoutBtn}
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  );
}

function PageContent({ user, page }) {
  const pagesContent = {
    Home: {
      heading: `Welcome Home, ${user}! 🎉`,
      text: "This is your personal hub. Explore updates, check your dashboard, and enjoy your journey! 🌟",

    },
    Profile: {
      heading: "Your Profile 🧑",
      text: `Username: ${user}\nManage your account, update info, and personalize your profile.`,

    },
    Dashboard: {
      heading: "Dashboard Overview 📊",
      text: "Track your activity, view progress, and get insights here.",

    },
    Settings: {
      heading: "Settings ⚙️",
      text: "Adjust your preferences, notifications, and security settings here.",

    }
  };

  const content = pagesContent[page];
  return (
    <div style={{ color: "white", textAlign: "center" }}>
      <h2 >{content.heading}</h2>
      <p style={{ whiteSpace: "pre-line" }}>{content.text}</p>

    </div>
  )
}
export default function App() {

  const [isLogin, setIsLogin] = useState(true);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [page, setPage] = useState("Home");
  const [password, setPassword] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [loggedUser, setLoggedUser] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!username || !email || !password || !confirmEmail) {
      alert("All fields required");
      return;
    }

    if (email !== confirmEmail) {
      alert("Emails do not match");
      return;
    }

    const res = await fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password
      }),

    });

    const data = await res.json();
    alert(data.message);
    if (data.message === "Signup successful") {
      setIsLogin(true)

    }


  };
  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });
    const data = await res.json();

    if (data.message === "Login success") {
      setLoggedUser(email);
    } else {
      alert("Invalid credentials");
    }
  };



  const handleLogout = () => {
    setLoggedUser("");
    setEmail("");
    setPassword("");
    setUsername("");
    setConfirmEmail("");
    setPage("Home");
  };
  if (loggedUser) {
    return (
      <>
        <Menu
          user={loggedUser}
          onLogout={handleLogout}
          setPage={setPage}
          page={page}
        />

        <div style={{ marginTop: "80px" }}>
          <PageContent user={loggedUser} page={page} />
        </div>
      </>
    );
  }
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{isLogin ? "Login" : "Signup"}</h2>

      <form onSubmit={isLogin ? handleLogin : handleSignup}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {!isLogin && (

          <>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="email"
              placeholder="Confirm Email"
              required

              value={confirmEmail}
              onChange={(e) => setConfirmEmail(e.target.value)}
            />

          </>



        )}


        <input
          type="password"
          placeholder="Password"
          required

          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <p>
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            style={{ marginLeft: "10px" }}
          >
            {isLogin ? "Signup" : "Login"}
          </button>
        </p>




      </form>
    </div>
  )

}
const menuStyles = {

  navbar: {
    position: "fixed",
    width: "100%",
    height: "60px",
    background: "rgba(0, 0, 0, 0.85)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    padding: "0 20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
    zIndex: 1000
  },

  logo: {
    fontSize: "22px",
    color: "#e50914",
    fontWeight: "bold",
    letterSpacing: "1px"
  },

  links: {
    display: "flex",
    gap: "40px"
  },

  activeLink: {
    color: "#ff3d00",
    fontWeight: "bold",
    borderBottom: "3px solid #ff3d00",
    paddingBottom: "3px",
    transition: "all 0.3s ease"
  },



  logoutBtn: {
    padding: "6px 12px",
    border: "none",
    borderRadius: "4px",
    background: "#e50914",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease"
  }

};


