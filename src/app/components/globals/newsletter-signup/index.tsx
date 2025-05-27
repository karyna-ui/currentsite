"use client";

import { useCallback, useEffect, useState } from "react";
import { BtnIcon } from "../btn-icon";
import { Arrow } from "../svg/arrow";
import "./style.scss";

export default function NewsletterSignup() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const label = "Email Address";

  const submitForm = useCallback(
    async (data: FormData) => {
      console.log(data);
      try {
        const email = data.get("email");
        console.log(email);

        const res = await fetch("/api/newsletter", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        });

        if (res.status !== 200) {
          throw new Error("Error submitting email");
        }

        setSuccess(true);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        const errorString = err.toString().split("Error: ")[1];
        setError(errorString);
      }

      setLoading(false);
    },
    [loading]
  );

  useEffect(() => {
    if (success) {
      setError("");
    }
  }, [success]);

  return (
    <div className="wrapper">
      <label>{(success && "Successfully Subscribed") || error || label}</label>
      <form
        className="row"
        action={(data) => {
          setLoading(true);
          submitForm(data);
        }}
      >
        <input name="email" placeholder="john.doe@gmail.com" />
        <BtnIcon type="submit" small>
          <Arrow />
        </BtnIcon>
      </form>
    </div>
  );
}
