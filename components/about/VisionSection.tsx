'use client'

import { motion } from "framer-motion";
import { Separator } from "../ui/separator";
import { Lightbulb, Goal } from "lucide-react";

const VisionSection = () => {
  return (
    <div className="container mx-auto mt-24 text-center py-20 px-8">
        <h2 className="text-3xl font-semibold mb-8">Karlin’s Vision & Mission</h2>
        <Separator className="mx-auto bg-orange-600 w-20 mb-10" />

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto py-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-card border rounded-2xl shadow-sm hover:shadow-orange-500 hover:scale-105 transition space-y-4"
          >
            <Lightbulb className="text-orange-600 w-10 h-10 mx-auto" />
            <h3 className="text-2xl font-bold text-orange-600">Visi</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              To be the leader of the best solutions and services in entire IT business field.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-card border rounded-2xl shadow-sm hover:shadow-orange-500 hover:scale-105 transition space-y-4"
          >
            <Goal className="text-orange-600 w-10 h-10 mx-auto"/>
            <h3 className="text-2xl font-bold text-orange-600 mb-4">Misi</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              To achieve the highest level beyond customer satisfaction in providing competitive integrated IT solutions to our value customer.
            </p>
          </motion.div>
        </div>
      </div>
  )
}

export default VisionSection