"use client";

import { useTracking } from "@/libs/analytics/useTracking";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BtnIcon } from "../btn-icon";
import { Arrow } from "../svg/arrow";
import "./style.scss";

export default function NewsletterSignup() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const label = "Email Address";
  const { trackEvent } = useTracking();
  const pathname = usePathname();

  const handleFormSubmit = async (data: FormData) => {
    setLoading(true);
    const email = data.get("email");

    try {
      // Track form submission attempt
      trackEvent("startForm", {
        form_name: "newsletter",
        form_type: "footer_signup", // More specific form type
      });

      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "An error occurred");
      }

      setSuccess(true);
      setError("");

      // Track successful form submission
      trackEvent("submitNewsletter", {
        email: email as string,
        source: pathname,
        list_type: "main_newsletter",
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      // Track form submission error
      trackEvent("abandonForm", {
        form_name: "newsletter",
        form_type: "footer_signup",
        completion_rate: 50, // Assuming 1 of 2 fields was filled
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (success) {
      setError("");
    }
  }, [success]);

  return (
    <div className="newsletter-signup">
      <label>{(success && "Successfully Subscribed") || error || label}</label>
      <form className="row" action={handleFormSubmit}>
        <input
          name="email"
          placeholder="john.doe@gmail.com"
          disabled={loading}
        />
        <BtnIcon type="submit" small disabled={loading}>
          <Arrow />
        </BtnIcon>
      </form>
    </div>
  );
}
