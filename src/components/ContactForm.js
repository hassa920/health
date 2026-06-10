"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    practiceName: "",
    providers: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  }

  function validate() {
    const newErrors = {};

    if (form.firstName.trim().length < 2) {
      newErrors.firstName = "First name is required";
    }

    if (form.lastName.trim().length < 2) {
      newErrors.lastName = "Last name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Valid email required";
    }

    if (form.message.trim().length < 10) {
      newErrors.message =
        "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(
          data.message || "Failed to submit form"
        );
      }

      setSuccess(true);

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        practiceName: "",
        providers: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
    >
      <h2>Send us a message</h2>

      <p className="form-sub">
        SynovoLabsCare — free audit, no obligation.
      </p>

      <div className="form-row">
        <div className="form-group">
          <input
            className="input"
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            required
          />

          {errors.firstName && (
            <span className="error">
              {errors.firstName}
            </span>
          )}
        </div>

        <div className="form-group">
          <input
            className="input"
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            required
          />

          {errors.lastName && (
            <span className="error">
              {errors.lastName}
            </span>
          )}
        </div>
      </div>

      <div className="form-group">
        <input
          className="input"
          type="email"
          name="email"
          placeholder="Work Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        {errors.email && (
          <span className="error">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-group">
        <input
          className="input"
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <input
          className="input"
          type="text"
          name="practiceName"
          placeholder="Practice Name"
          value={form.practiceName}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <select
          className="input"
          name="providers"
          value={form.providers}
          onChange={handleChange}
        >
          <option value="" disabled>
            Number of Providers
          </option>

          <option value="1">1</option>
          <option value="2-5">2–5</option>
          <option value="6-15">6–15</option>
          <option value="16+">16+</option>
        </select>
      </div>

      <div className="form-group">
        <textarea
          className="textarea"
          name="message"
          placeholder="How can SynovoLabsCare help?"
          rows={4}
          value={form.message}
          onChange={handleChange}
          required
        />

        {errors.message && (
          <span className="error">
            {errors.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="btn-primary btn-full"
        disabled={loading}
      >
        {loading ? "Sending..." : "Submit Request"}
      </button>

      {success && (
        <div
          style={{
            marginTop: "15px",
            padding: "12px",
            borderRadius: "10px",
            background: "#e8f5e9",
            color: "#2e7d32",
            fontWeight: "500",
          }}
        >
          Thank you! Your inquiry has been submitted
          successfully. We will contact you soon.
        </div>
      )}
    </form>
  );
}