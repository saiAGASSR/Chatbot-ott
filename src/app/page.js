
import Backgroundusage from "@/components/animation/Backgroundusage";
import Chatbot from "@/components/Chatbot";
import Entry from "@/components/Entry";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full min-h-screen overflow-auto">

      <Backgroundusage />
      <Entry />
      <Chatbot />

   </div>
  );
}
