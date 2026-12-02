import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../../services/authService";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    passwordConf: "",
    email: "",
    phoneNumber: ""
  });
  const [submitting, setSubmitting] = useState(false)

  const { username, password, passwordConf, email, phoneNumber } = formData;

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });

  }


  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setSubmitting(true)
      await signUp(formData);
      navigate('/sign-in')
    } catch (err) {
      setError(err.response.data.message);
      setSubmitting(false)
    }
  }

  function isFormInvalid() {
    return !(username && password && password === passwordConf && email && phoneNumber);
  };

  return (
    <main id='main-container'>
      <title>Sign Up</title>
      <p className="error">{error}</p>
      <form onSubmit={handleSubmit}>
        <div id="form-header">
          <img src='https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png'></img>
          <h1>Sign Up</h1>
        </div>
        <div id='entry'>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            name="username"
            onChange={handleChange}
            required
          />
        </div>
        <div id='entry'>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>
        <div id='entry'>
          <label htmlFor="confirm">Confirm Password:</label>
          <input
            type="password"
            id="confirm"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
        </div>
        <div id='entry'>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" value={email} name="email" onChange={handleChange} required />
        </div>
        <div id='entry'>
          <label htmlFor="phoneNumber">Phone Number:</label>
          <input type="Number" id="phoneNumber" value={phoneNumber} name="phoneNumber" onChange={handleChange} required />
        </div>
        <div id='form-footer'>
          <button disabled={isFormInvalid() || submitting}>{submitting ? 'Signing up...' : 'Sign Up'}</button>
          <button onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </main>
  );
}
export default Signup;