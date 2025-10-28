'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import emailjs from "emailjs-com";
import { useState } from "react"
const ContactForm = () => 
{
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    })

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
}

const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    emailjs
      .send(
        "service_y5qjfy9",
        "template_tsxu37g",
        {
          name: form.name,
          email: form.email,
          time: new Date().toLocaleString(),
          message: form.message,
        },
        "Si6HK5UAVnxxdx7ia"
      )
      .then(() => {
        alert("Pesan berhasil dikirim ✅");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => alert("Gagal mengirim pesan ❌"))
      .finally(() => setLoading(false));
}
  return (
    <Card className="max-w-xl w-full">
            <CardHeader>
                <CardTitle className="text-3xl">Shield Your Digital Assets:</CardTitle>
                <CardDescription>Contact Us for Tailored Solutions</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-2">
                        <Input type="name" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
                        <Input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required/>
                        <Textarea className="col-span-2 h-40" name="message" placeholder="Message" value={form.message} onChange={handleChange} required />
                        <Button className="col-span-2" type="submit" disabled={loading}>
                            {loading ? "Loading..." : "Submit Your Detail"}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
  )
}

export default ContactForm