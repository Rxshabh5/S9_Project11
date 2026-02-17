import React from 'react'
import { useState } from 'react'
import '../styles/auth-form.css'

const Registration = () => {
  const [status, setStatus] = React.useState(false)
  const [username, setUsername] = React.useState("")
  const [cpassword, setCpassword] = React.useState("")
  const [password, setPassword] = React.useState("")
  

  const btnsubmit = (e) => {
    e.preventDefault()
    alert('Form Submitted')
  }

  const btnreset = (e) => {
    alert('Form Reset')
  }

  const validateUsername = (username,password,cpassword) => {
    if (username.length>4 && password === cpassword && password.length>4) {
      setStatus(true)
    } else {
      setStatus(false)
    }
  }

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2 className="form-title">Registration</h2>

        <form onSubmit={btnsubmit}>
          <table className="form-table">
            <tbody>
              <tr className="form-group">
                <td>
                  <label htmlFor="name">Name</label>
                </td>
                <td>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    onChange={(e)  => {
                      const value = e.target.value
                      setUsername(value)
                      validateUsername(value,password,cpassword)
                    }}
                  />
                </td>
              </tr>

              <tr className="form-group">
                <td>
                  <label htmlFor="email">Email</label>
                </td>
                <td>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                  />
                </td>
              </tr>

              <tr className="form-group">
                <td>
                  <label htmlFor="password">Password</label>
                </td>
                <td>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    onChange={(e) => {
                      
                      setPassword(e.target.value)
                      const value = e.target.value
                      validateUsername(username,value,cpassword)
                      
                    
                    }}
                  />
                </td>
              </tr>

              <tr className="form-group">
                <td>
                  <label htmlFor="confirm">Confirm Password</label>
                </td>
                <td>
                  <input
                    id="confirm"
                    name="confirm"
                    type="password"
                    placeholder="Confirm your password"
                    onChange={(e) => {
                      setCpassword(e.target.value)
                      validateUsername(username,password,e.target.value)
                    }}
                  />
                </td>
              </tr>

              <tr className="btn-group">
                <td colSpan="2">
                  <button type="submit" className="btn btn-primary"
                   disabled={!status}>
                    Submit
                  </button> 
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-secondary"
                   
                    onClick={btnreset}
                  >
                    Reset
                  </button>
                </td>
              </tr>
              <tr>{username}:::{status}</tr>




            </tbody>
          </table>
        </form>
      </div>
    </div>
  )
}

export default Registration
