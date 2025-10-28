import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
const page = () => {
  return (
    <div className="space-y-8">
      <div className="relative h-60">
        <Image
          alt="costumer"
          src="/assets/customer.png"
          className="object-cover"
          fill
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="md:text-6xl text-4xl font-semibold text-center">
            Ready to Discuss Your IT Needs Today?
          </h1>
        </div>
      </div>
      <div className="container mx-auto px-8 pt-10 pb-4 ">
        <h2 className="text-4xl font-bold">
          Get In touch With Our <br/> <span className="text-orange-700">Experts</span>
        </h2>
      </div>
      <div className="container flex justify-center md:flex-row flex-col mx-auto px-8 py-10 gap-6 items-center">
        <div className="w-full md:max-w-md space-y-6">
            <div className="flex items-center justify-between border px-4 py-5 rounded-md bg-card">
                <div className="flex gap-4 items-center">
                    <div className="border rounded-full p-2 bg-orange-700">
                    <PhoneCall className="w-10 h-10" />
                    </div>
                    <span className="text-4xl font-semibold">Call Us</span>                
                </div>
                <Button asChild>
                    <Link href="tel:02129866030">
                    Request Callback
                    </Link>
                </Button>
            </div>
            <div className="flex items-center justify-between border px-4 py-5 rounded-md bg-card">
                <div className="flex gap-4 items-center">
                    <div className="border rounded-full p-2 bg-orange-700">
                    <Mail className="w-10 h-10" />
                    </div>
                    <span className="text-4xl font-semibold">Email Us</span>                
                </div>
                <Button asChild>
                    <Link href="mailto: sales@karlin-mastrindo.com">
                    Send Email
                    </Link>
                </Button>
            </div>
            <div className="flex items-center justify-between border px-4 py-5 rounded-md bg-card">
                <div className="flex gap-4 items-center">
                    <div className="border rounded-full p-2 bg-orange-700">
                    <MapPin className="w-10 h-10" />
                    </div>
                    <span className="text-4xl font-semibold">Visit Us</span>                
                </div>
                <Button asChild>
                    <Link href="https://maps.app.goo.gl/xJTo7CadkefjqzVj7">
                    Open Map
                    </Link>
                </Button>
            </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
};

export default page;
