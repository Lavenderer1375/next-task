import Image from "next/image";
import { JSX } from "react";
interface itemsType {
  icon: JSX.Element;
  title: string;
  text: string;
}

export const items: itemsType[] = [
  {
    icon: <Image src="./Growth-Plan.svg" alt="growth" width={56} height={56} />,
    title: "نداشتن برنامه برای رشد",
    text: "اگر استراتژی مشخصی برای رشد ندارید، پرشین سایت نقشه راه جامعی برای شما طراحی خواهد کرد.",
  },
  {
    icon: (
      <Image src="./Waste-of-funds.svg" alt="waste" width={56} height={56} />
    ),
    title: "دغدغه هدر رفتن بودجه",
    text: "اگر نگران عدم کسب نتیجه هستید، پرشین سایت با برنامه‌ریزی دقیق به شما اطمینان می‌دهد که از بودجه خود به بهترین نحو استفاده خواهید کرد",
  },
  {
    icon: <Image src="./Advertising.svg" alt="ads" width={56} height={56} />,
    title: "عدم تخصص تیم در تبلیغات",
    text: "اگر تیم شما تجربه کافی در زمینه تبلیغات ندارد، ما تمامی فرآیندها را به صورت حرفه‌ای و با کیفیت بالا انجام خواهیم داد",
  },
  {
    icon: (
      <Image
        src="./Lack-of-clear-strategy.svg"
        alt="Growth"
        width={56}
        height={56}
      />
    ),
    title: "نبود استراتژی مشخص",
    text: "نگران هماهنگی با اهداف کسب‌وکار خود نباشید؛ پرشین سایت برنامه‌ای متناسب با نیازهای شما طراحی خواهد کرد",
  },
  {
    icon: (
      <Image
        src="./Ignorance-of-the-effect-of-advertising.svg"
        alt="Growth"
        width={56}
        height={56}
      />
    ),
    title: "ناآگاهی از تأثیر تبلیغات",
    text: " بسیاری از افراد نمی‌دانند که کمپین‌های تبلیغاتی چگونه می‌توانند منجر به افزایش فروش شوند؛ ما این تأثیرات را به وضوح برای شما نمایش خواهیم داد",
  },
  {
    icon: (
      <Image
        src="./Imagining-the-time-consuming-nature-of-the-results.svg"
        alt="Growth"
        width={56}
        height={56}
      />
    ),
    title: "تصور زمان‌بر بودن نتایج",
    text: "برخی از افراد نگران این هستند که نتایج تبلیغات دیر به دست آید، در حالی که پرشین سایت با سرعت بالا، شما را در دستیابی به نتایج مطلوب یاری می‌کند",
  },
  {
    icon: (
      <Image
        src="./Fear-of-management-complexity.svg"
        alt="Growth"
        width={56}
        height={56}
      />
    ),
    title: "ترس از پیچیدگی مدیریت",
    text: "مدیران ممکن است نگران دشواری مدیریت کمپین‌ها باشند، اما ما تمامی فرآیندها را به ساده‌ترین شکل ممکن ارائه می‌دهیم",
  },
  {
    icon: <Image src="./expenses.svg" alt="Growth" width={56} height={56} />,
    title: "نگرانی از هزینه‌های تبلیغات",
    text: "برخی افراد ممکن است تصور کنند که تبلیغات هزینه‌بر است؛ اما پرشین سایت با ارائه سود بالا، این هزینه‌ها را جبران می‌کند",
  },
];
