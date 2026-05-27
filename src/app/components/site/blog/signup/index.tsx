import "./style.scss"
import NewsletterSignup from "@/app/components/globals/newsletter-signup"
import { Label } from "@/app/components/globals/label"

export default function Signup() {
  return (
    <div className="signup">
      <Label contrast>Newsletter</Label>
      <h5 className="t-h3">Stay up to date on all the news</h5>
      <NewsletterSignup/>
    </div>
  )
}