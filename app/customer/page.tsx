import { CarouselPage } from "@/components/home/CarouselPage";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";

const customers = [
  { id: 1, image: "/assets/industries/lenovo.png" },
  { id: 2, image: "/assets/industries/microsoft.png" },
  { id: 3, image: "/assets/industries/fortinet.png" },
  { id: 4, image: "/assets/industries/acer.png" },
  { id: 5, image: "/assets/industries/lenovo.png" },
];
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
          <h1 className="md:text-6xl text-4xl font-semibold text-center">We Are Trusted By</h1>
        </div>
      </div>
      <div className="container mx-auto py-10 px-8 space-y-6">
        <h1 className="md:text-4xl text-2xl text-center font-semibold">Our Clients</h1>
        <Separator className="mx-auto bg-orange-600 w-20 mb-10" />
        <Tabs defaultValue="financial" className="w-full px-8 py-10">
          <TabsList className="bg-transparent mx-auto max-w-md">
            <TabsTrigger asChild value="financial">
              <Button variant="link" size="lg">Financial</Button>
            </TabsTrigger>
            <TabsTrigger asChild value="manufacturing">
              <Button variant="link" size="lg">Manufacturing</Button>
            </TabsTrigger>
            <TabsTrigger asChild value="telco-service-provider">
              <Button variant="link" size="lg">Telco & Service Provider</Button>
            </TabsTrigger>
            <TabsTrigger asChild value="mining-oil-gas">
              <Button variant="link" size="lg">Mining, Oil & Gas</Button>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="financial">
            <CarouselPage data = {customers} />
            <CarouselPage data = {customers} />
          </TabsContent>
          <TabsContent value="manufacturing">
            <CarouselPage data = {customers} />
            <CarouselPage data = {customers} />
          </TabsContent>
          <TabsContent value="telco-service-provider">
            <CarouselPage data = {customers} />
            <CarouselPage data = {customers} />
          </TabsContent>
          <TabsContent value="mining-oil-gas">
            <CarouselPage data = {customers} />
            <CarouselPage data = {customers} />
          </TabsContent>
        </Tabs>
      </div>

      <div className="bg-card">
        <div className="max-w-6xl flex justify-between items-center mx-auto py-40 px-8 space-y-6">
          <div className="relative space-y-2 mx-auto">
            <p className="text-2xl  font-semibold text-orange-700">Let's Work</p>
            <h2 className=" text-8xl font-semibold mb-10">With Us</h2>
            <ArrowUpRight className="absolute top-10 stroke-4 right-0 w-8 h-8 text-orange-700" />
          <div className="flex gap-4 items-center">
            <p className="text-md">Follow Us</p>
            <div className="flex gap-2 items-center">
              <Link href={"https://www.instagram.com"}>
                <FaFacebook className="w-6 h-6 hover:scale-120 transition hover:text-orange-500" />
              </Link>
              <Link href={"https://www.instagram.com"}>
                <FaInstagram className="w-6 h-6 hover:scale-120 transition hover:text-orange-500" />
              </Link>
              <Link href={"https://www.instagram.com"}>
                <FaXTwitter className="w-6 h-6 hover:scale-120 transition hover:text-orange-500" />
              </Link>
            </div>
          </div>
          </div>
          <div>
            <Image
              src="/assets/customer-2.png"
              alt="logo"
              width={512}
              height={512}
              className="object-cover md:block hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
