import React from 'react';

/**
 * HoneypotField — A bot-detection component using the Honeypot technique.
 *
 * HOW IT WORKS:
 * ------------
 * 1. A hidden input field is rendered inside the form.
 * 2. Real users cannot see it (it's visually moved off-screen via CSS).
 * 3. Bots that auto-fill forms will fill EVERY input they find — including this one.
 * 4. On form submit, if this field has any value → it's a bot → block the submission.
 *
 * WHY NOT `display:none` or `visibility:hidden`?
 * -----------------------------------------------
 * Smarter bots skip fields that are hidden via those CSS properties.
 * Instead, we use `position: absolute` with `left: -9999px` to move
 * the field completely off-screen. It's invisible to humans but
 * still present in the DOM and readable by bots.
 *
 * FIELD NAMING STRATEGY:
 * -----------------------
 * The field is named "website" — a common field bots are trained to fill.
 * Avoid naming it "honeypot" or "trap" as some bots are smart enough
 * to skip fields with suspicious names.
 *
 * USAGE:
 * ------
 * const [honeypot, setHoneypot] = useState('');
 * ...
 * <HoneypotField value={honeypot} onChange={setHoneypot} />
 * ...
 * if (honeypot) { // bot detected — block submission }
 */

interface HoneypotFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const HoneypotField: React.FC<HoneypotFieldProps> = ({ value, onChange }) => {
  return (
    /*
     * aria-hidden="true"  — screen readers skip this field entirely,
     *                        so it doesn't confuse visually impaired users.
     * tabIndex={-1}       — keyboard users won't accidentally tab into it.
     * autoComplete="off"  — prevents the browser's own autofill from triggering it
     *                        (since browser autofill is not a bot).
     */
    <div className="honeypot-field" aria-hidden="true">
      {/* The label uses a generic name to look legitimate to bots */}
      <label htmlFor="website">Website</label>
      <input
        id="website"
        name="website"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        placeholder="Your website URL"
      />
    </div>
  );
};

export default HoneypotField;
