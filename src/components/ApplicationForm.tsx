"use client";

import { useRef, useState, type FormEvent } from "react";
import { applicationUrl, validateApplication, type Application } from "@/lib/application";
import styles from "./ApplicationForm.module.css";

const fields = [
  { key: "name", label: "Name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel", wide: true },
  { key: "comment", label: "Comment", wide: true },
] as const;

export function ApplicationForm() {
  const [values, setValues] = useState<Application>({ name: "", email: "", phone: "", comment: "" });
  const [errors, setErrors] = useState<Partial<Application>>({});
  const [sentUrl, setSentUrl] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateApplication(values);
    setErrors(found);
    const first = fields.find((f) => found[f.key]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`#${first.key}`)?.focus();
      return;
    }
    const url = applicationUrl(values);
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.assign(url); // pop-up blocked
    setSentUrl(url);
  };

  return (
    <form ref={form} className={styles.form} onSubmit={submit} noValidate aria-label="Job application">
      {fields.map((f) => {
        const error = errors[f.key];
        const input = {
          id: f.key,
          name: f.key,
          placeholder: " ", // lets the label rest inside the empty box
          value: values[f.key],
          onChange: (e: { target: { value: string } }) => {
            setValues((v) => ({ ...v, [f.key]: e.target.value }));
            setErrors((x) => ({ ...x, [f.key]: undefined }));
            setSentUrl("");
          },
          "aria-invalid": !!error,
          "aria-describedby": error ? `${f.key}-error` : undefined,
        };
        return (
          <div key={f.key} className={styles.field} data-wide={"wide" in f}>
            <div className={styles.box}>
              {"type" in f ? (
                <input {...input} type={f.type} autoComplete={f.autoComplete} required={"required" in f} />
              ) : (
                <textarea {...input} rows={6} maxLength={1000} />
              )}
              <label htmlFor={f.key}>
                {f.label}
                {"required" in f && <span aria-hidden="true">*</span>}
              </label>
            </div>
            {error && (
              <p id={`${f.key}-error`} className={styles.error}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      <button type="submit" className={`btn ${styles.submit}`}>Submit</button>
      <p className={styles.note}>
        This opens WhatsApp with your details filled in. Attach your resume there, then press send.
      </p>

      <div role="status" className={styles.status}>
        {sentUrl && (
          <p>
            Your message is ready in WhatsApp. It reaches us once you press send there.{" "}
            <a className="link" href={sentUrl} target="_blank" rel="noopener noreferrer">
              Open WhatsApp again
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
