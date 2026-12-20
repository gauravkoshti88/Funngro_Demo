import { useState } from "react";
import { createInquiry } from "../../services/inquiryService.js";
import { projectInterests } from "../../utils/content.js";

const initialForm = {
  firstName: "",
  email: "",
  interest: projectInterests[0]
};

export default function InterestForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, message: "", error: false });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ loading: true, message: "", error: false });

    try {
      const result = await createInquiry(form);
      setStatus({ loading: false, message: result.message, error: false });
      setForm(initialForm);
    } catch (error) {
      setStatus({
        loading: false,
        message: error.message || "Unable to submit right now. Please try again.",
        error: true
      });
    }
  }

  return (
    <form className="interest-form" onSubmit={handleSubmit}>
      <h3>Tell us what interests you</h3>
      <p className="muted">Demo form. Avoid entering sensitive personal information.</p>

      <label htmlFor="firstName">First name</label>
      <input id="firstName" name="firstName" value={form.firstName}
        onChange={updateField} maxLength="50" required />

      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" value={form.email}
        onChange={updateField} maxLength="120" required />

      <label htmlFor="interest">Area of interest</label>
      <select id="interest" name="interest" value={form.interest} onChange={updateField}>
        {projectInterests.map((interest) => <option key={interest}>{interest}</option>)}
      </select>

      <button className="button" type="submit" disabled={status.loading}>
        {status.loading ? "Submitting..." : "Submit interest"}
      </button>

      {status.message && (
        <p className={status.error ? "form-message error" : "form-message"} role="status">
          {status.message}
        </p>
      )}
    </form>
  );
}
