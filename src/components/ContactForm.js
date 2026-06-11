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
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  }

  function validate() {
    const newErrors = {};

    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!firstName) {
      newErrors.firstName = "First name is required";
    } else if (firstName.length < 2) {
      newErrors.firstName =
        "First name must be at least 2 characters";
    }

    if (!lastName) {
      newErrors.lastName = "Last name is required";
    } else if (lastName.length < 2) {
      newErrors.lastName =
        "Last name must be at least 2 characters";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email =
        "Please enter a valid email address";
    }

    if (phone) {
      const cleanedPhone = phone.replace(/\D/g, "");

      if (cleanedPhone.length < 10) {
        newErrors.phone =
          "Please enter a valid phone number";
      }
    }

    if (!form.providers) {
      newErrors.providers =
        "Please select number of providers";
    }

    if (!message) {
      newErrors.message = "Message is required";
    } else if (message.length < 20) {
      newErrors.message =
        "Message must be at least 20 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;
    if (!validate()) return;

    setLoading(true);
    setSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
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
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <h2>Send us a message</h2>

      <p className="form-sub">
        SynovoLabsCare — free audit, no obligation.
      </p>

      <div className="form-row">
        <div className="form-group">
          <input
            className={`input ${
              errors.firstName ? "input-error" : ""
            }`}
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
          />
          <div className="error">
            {errors.firstName || "\u00A0"}
          </div>
        </div>

        <div className="form-group">
          <input
            className={`input ${
              errors.lastName ? "input-error" : ""
            }`}
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
          />
          <div className="error">
            {errors.lastName || "\u00A0"}
          </div>
        </div>
      </div>

      <div className="form-group">
        <input
          className={`input ${
            errors.email ? "input-error" : ""
          }`}
          type="email"
          name="email"
          placeholder="Work Email"
          value={form.email}
          onChange={handleChange}
        />
        <div className="error">
          {errors.email || "\u00A0"}
        </div>
      </div>

      <div className="form-group">
        <input
          className={`input ${
            errors.phone ? "input-error" : ""
          }`}
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />
        <div className="error">
          {errors.phone || "\u00A0"}
        </div>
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
        <div className="error">&nbsp;</div>
      </div>

      <div className="form-group">
        <select
          className={`input ${
            errors.providers ? "input-error" : ""
          }`}
          name="providers"
          value={form.providers}
          onChange={handleChange}
        >
          <option value="">
            Select Number of Providers
          </option>
          <option value="1">1</option>
          <option value="2-5">2–5</option>
          <option value="6-15">6–15</option>
          <option value="16+">16+</option>
        </select>

        <div className="error">
          {errors.providers || "\u00A0"}
        </div>
      </div>

      <div className="form-group">
        <textarea
          className={`textarea ${
            errors.message ? "input-error" : ""
          }`}
          name="message"
          placeholder="How can SynovoLabsCare help?"
          rows={5}
          value={form.message}
          onChange={handleChange}
        />

        <div className="char-counter">
          {form.message.length}/1000
        </div>

        <div className="error">
          {errors.message || "\u00A0"}
        </div>
      </div>

      <button
        type="submit"
        className="btn-primary btn-full"
        disabled={loading}
      >
        {loading ? "Sending..." : "Submit Request"}
      </button>

      {success && (
        <div className="form-success">
          Thank you! Your inquiry has been submitted
          successfully. We will contact you soon.
        </div>
      )}
    </form>
  );
}