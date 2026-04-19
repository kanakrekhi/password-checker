import React, { useState } from "react";

const PasswordChecker = () => {
  const [password, setPassword] = useState("");

  // Step 1: Check each condition (simple variables)
  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);

  // Step 2: Calculate score (how many conditions are true)
  let score = 0;
  if (hasLength) score++;
  if (hasUpper) score++;
  if (hasLower) score++;
  if (hasNumber) score++;
  if (hasSpecial) score++;

  // Step 3: Decide strength
  let strength = "WEAK";
  if (score === 5) {
    strength = "STRONG";
  } else if (score >= 3) {
    strength = "MEDIUM";
  }

  return (
    <div className="box">
      <h2 className="title">⚡ PASSWORD SECURITY SYSTEM ⚡</h2>

      {/* Input */}
      <input
        type="password"
        placeholder="Enter password..."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input"
      />

      {/* Strength Text */}
      {password && (
        <div className={`strength ${strength.toLowerCase()}`}>
          {strength}
        </div>
      )}

      {/* Strength Bar */}
      <div className="bar">
        <div
          className={`fill ${strength.toLowerCase()}`}
          style={{ width: `${(score / 5) * 100}%` }}
        ></div>
      </div>

      {/* Checklist */}
      <ul className="rules">
        <li className={hasLength ? "valid" : ""}>✔ At least 8 characters</li>
        <li className={hasUpper ? "valid" : ""}>✔ One uppercase letter</li>
        <li className={hasLower ? "valid" : ""}>✔ One lowercase letter</li>
        <li className={hasNumber ? "valid" : ""}>✔ One number</li>
        <li className={hasSpecial ? "valid" : ""}>✔ One special character</li>
      </ul>
    </div>
  );
};

export default PasswordChecker;