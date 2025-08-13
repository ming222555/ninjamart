import Image from "next/image";

import QuestionText from "./QuestionText";

export default function SectionPrelude({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div style={{ display: "block", width: 363, height: 269 }}>
        <Image
          src="/images/Tittle@3x.png"
          alt="jom kuiz"
          width={926}
          height={688}
          priority
          layout="responsive"
          sizes="(min-width: 1px) 363px"
        />
      </div>
      <QuestionText className="mx-auto box-content w-[15rem] px-6 py-3 mt-4">
        SEJAUH MANA ANDA KENAL SNEK TEMPATAN ANDA?
      </QuestionText>
      {children}
    </>
  );
}
