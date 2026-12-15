
import { useState } from "react";

function Form({ children }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      {typeof children === "function"
        ? children({
            name,
            setName,
            email,
            setEmail,
            submitted
          })
        : children}
    </form>
  );
}

Form.Input = function Input({ type, placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

Form.Button = function Button({ children }) {
  return (
    <button type="submit">{children}</button>
  );
};

Form.Card = function Card({ name, email, submitted }) {
  if (!submitted) return null;

  return (
    <div className="card">
      <h3>Dati inseriti</h3>
      <p>Nome: {name}</p>
      <p>Email: {email}</p>
    </div>
  );
};

export default Form;
