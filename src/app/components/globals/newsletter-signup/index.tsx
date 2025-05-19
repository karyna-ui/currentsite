"use client"
import "./style.scss"
import { useState, useRef, useCallback, useEffect } from "react"
import { BtnIcon } from "../btn-icon"
import { Arrow } from "../svg/arrow"

export default function NewsletterSignup() {
  const [focused, setFocused] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const input = useRef(null)

  const submitForm = useCallback(
    async (data) => {
      try {
        const email = data.get('email')

        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
          }),
        })

        if (res.status !== 200) {
          throw new Error('Error submitting email')
        }

        setSuccess(true)
      } catch (err) {
        const errorString = err.toString().split('Error: ')[1]
        setError(errorString)
      }

      setLoading(false)
    },
    [loading],
  ) 

  useEffect(() => {
    if (success) {
      setError('')
    }
  }, [success])

  return (
    <div className="wrapper">
      <label>Email Address</label>
      <div className="row">
        <input placeholder="john.doe@gmail.com"/>
        <BtnIcon><Arrow/></BtnIcon>
      </div>
    </div>
  )
}