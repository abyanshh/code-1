import { TbHomeSignal } from "react-icons/tb";
import {
  BrickWallShield,
  Database,
  CloudCog,
  Users,
  MonitorCog,
} from "lucide-react";
import SeparatorSection from "./SeparatorSection";

const ServiceSection = () => {
  const data = [
    {
      icon: <Database className="text-4xl" />,
      title: "Data Center Modernization",
      description:
        "Optimize your infrastructure with our modernization solutions. We deliver tailored solutions to meet your evolving needs.",
    },
    {
      icon: <TbHomeSignal className="text-2xl" />,
      title: "Smart Solutions",
      description:
        "Elevate your living with smart solutions. Our innovative technologies streamline daily tasks and enhance convenience in your home.",
    },
    {
      icon: <BrickWallShield className="text-4xl" />,
      title: "Cyber Security Solutions",
      description:
        "Protect your business with our robust solutions. We implement proactive measures to safeguard your data and infrastructure.",
    },
    {
      icon: <CloudCog className="text-4xl" />,
      title: "Data Management",
      description:
        "Unlock the power of the cloud with our comprehensive offerings. We help you harness cloud computing for increased agility",
    },
    {
      icon: <Users className="text-4xl" />,
      title: "IT Consulting",
      description:
        "Gain strategic guidance with our consulting services. Our experienced consultants develop customized solutions for business growth.",
    },
    {
      icon: <MonitorCog className="text-4xl" />,
      title: "Managed Services",
      description:
        "Streamline your operations with our managed services. From monitoring to helpdesk support, we take care of your IT needs.",
    },
  ];

  return (
    <section className="py-20 mt-10">
        <div className="flex flex-col justify-center">
          <SeparatorSection title="Services & Solutions" />
          <h2 className="text-4xl text-center font-semibold">
            We Provide to You
          </h2>
          <div className="mt-5 container mx-auto p-10">
            <div className="grid md:grid-cols-3 grid-cols-1 gap-8">
              {data.map((item) => (
                <div key={item.title} className="bg-card p-6 rounded-xl space-y-7 hover:scale-105 hover:shadow-orange-500 shadow-sm transition">
                  <span className="text-orange-700">{item.icon}</span>
                  <h2 className="text-2xl font-semibold">{item.title}</h2>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
};

export default ServiceSection;
