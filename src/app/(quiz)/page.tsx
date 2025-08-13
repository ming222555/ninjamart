"use client";

import Image from "next/image";
import { useState } from "react";

import SectionPrelude from "../../ui/home/SectionPrelude";
import SectionQuestionSheet from "../../ui/home/SectionQuestionSheet";

export default function Home() {
  const [isStartQuestion, setIsStartQuestion] = useState(false);

  return (
    <article className="text-center p-5">
      {!isStartQuestion ? (
        <SectionPrelude>
          {/* <button
            className="text-3xl font-bold text-[#f06a69] bg-[#fcf8f5] shadow-[0_8px_8px_rgba(0,0,0,0.25)] self-center px-12 py-3 mt-5 rounded-full"
            onClick={() => setIsStartQuestion(true)}
          >
            MULA
          </button> */}
          <Image
            src="/images/mula.png"
            alt="start"
            width={192}
            height={48}
            loading="eager"
            layout="fixed"
            sizes="(min-width: 1px) 192px"
            className="mx-auto mt-6"
            role="button"
            onClick={() => setIsStartQuestion(true)}
          />
        </SectionPrelude>
      ) : (
        <SectionQuestionSheet />
      )}
    </article>
  );
}
