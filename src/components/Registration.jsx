import React, { useState } from "react";

const Registration = () => {
  const [status, setStatus] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const btnSubmitClick = () => {
    alert("SUCCESSFULLY SUBMITTED");
  };

  const btnResetClick = () => {
    setUsername("");
    setPassword("");
    setRetypePassword("");
    setPasswordError("");
    setStatus(true);
    alert("SUCCESSFULLY RESET");
  };

  const validateUsername = (value) => {
    if (value.length >= 8) {
      setStatus(false);
    } else {
      setStatus(true);
    }
  };

  const validatePasswordMatch = (pass, rePass) => {
    if (rePass === "") {
      setPasswordError("");
      return;
    }

    if (pass !== rePass) {
      setPasswordError("Passwords do not match");
      setStatus(true);
    } else {
      setPasswordError("");
      if (username.length >= 8) {
        setStatus(false);
      }
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        
        background: "linear-gradient(to right, #e0e3e6, #e4eded)",
        fontFamily: "Arial, sans-serif",
      }
    }
    >
      <table
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          width: "400px",
        }}
      >
        <tbody>
          <tr>
            <td style={{ textAlign: "center", paddingBottom: "15px" }}>
              <h3 style={{ margin: 0 }}>Registration</h3>
            </td>
          </tr>

          <tr>
            <td style={{ paddingBottom: "10px" }}>
              <input
                type="text"
                placeholder="Enter the user name"
                value={username}
                onChange={(e) => {
                  const val = e.target.value;
                  setUsername(val);
                  validateUsername(val);
                }}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #e7a1a1",
                }}
              />
            </td>
          </tr>

          <tr>
            <td style={{ paddingBottom: "10px" }}>
              <input
                type="password"
                placeholder="Enter the password"
                value={password}
                onChange={(e) => {
                  const val = e.target.value;
                  setPassword(val);
                  validatePasswordMatch(val, retypePassword);
                }}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #efa0a0",
                }}
              />
            </td>
          </tr>

          <tr>
            <td style={{ paddingBottom: "5px" }}>
              <input
                type="password"
                placeholder="Retype your password"
                value={retypePassword}
                onChange={(e) => {
                  const val = e.target.value;
                  setRetypePassword(val);
                  validatePasswordMatch(password, val);
                }}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #f59999",
                }}
              />
              <div
                style={{
                  color: "red",
                  fontSize: "12px",
                  marginTop: "5px",
                }}
              >
                {passwordError}
              </div>
            </td>
          </tr>

          <tr>
            <td style={{ paddingBottom: "10px" }}>
              <input
                type="text"
                placeholder="Enter the email id"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #f3a1a1",
                }}
              />
            </td>
          </tr>

          <tr>
            <td style={{ textAlign: "center", paddingTop: "10px" }}>
              <button
                disabled={status}
                onClick={btnSubmitClick}
                style={{
                  padding: "8px 15px",
                  backgroundColor: status ? "#ccc" : "#ee89c2",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: status ? "not-allowed" : "pointer",
                  marginRight: "10px",
                }}
              >
                Submit
              </button>

              <button
                onClick={btnResetClick}
                style={{
                  padding: "8px 15px",
                  backgroundColor: "#eb89a8",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Reset
              </button>
            </td>
          </tr>

          <tr>
            <td style={{ textAlign: "center", paddingTop: "10px" }}>
              <h5 style={{ margin: 0 }}>
                {username} ::: {status ? "Invalid" : "Valid"}
              </h5>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Registration;
