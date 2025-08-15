import React from "react";
import './InputField.css';
function InputField({ label,type,placeholder, value, onChange }) {
  return (
    <div className="login-input-group">
        <label >{label}</label>
        <input 
            type={type}
            placeholder= {placeholder}
            value={value}
            onChange={onChange}
            required />
    </div>
  );
}
export default InputField;