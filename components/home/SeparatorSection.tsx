import { Separator } from "@/components/ui/separator";

const SeparatorSection = ({ title }: { title: string }) => {
  return (
    <div className="flex gap-4 items-center w-full justify-center p-6 mb-10">
      <Separator className="border-orange-700 border-2 max-w-30" />
      <p>{title}</p>
      <Separator className="border-orange-700 border-2 max-w-30" />
    </div>
  );
};

export default SeparatorSection;
