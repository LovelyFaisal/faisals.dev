"use client";
import Image from "next/image";
import ProductCard from "./product-card";
import PathTestCard from "./path-test-card";
import DownloadInput from "@/components/download-input";
import { useState, useEffect } from "react";
export default function Free() {
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <section className="flex flex-col gap-6 py-10">
      <div className="flex items-center gap-1">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold">مصادر مجّانيّة</h2>
          {/* <p className="text-[#64748B] text-sm">
            بنية تحتية متكاملة وأدوات تطوير احترافية
          </p> */}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <ProductCard setIsOpen={setOpen} />
        <PathTestCard />
        {isOpen && <DownloadInput setIsOpen={setOpen} />}
      </div>
    </section>
  );
}
