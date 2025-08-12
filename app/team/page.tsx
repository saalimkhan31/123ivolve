'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, Award, BookOpen, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import DSC072501024x683 from "../../assets/DSC07250-1024x683.jpg"
import DSC0722231024x683 from "../../assets/DSC07222-3-1024x683.jpg"
import DSC0731811024683 from "../../assets/DSC0731811024683.jpg"
import DSC071991024x683 from "../../assets/DSC07199-1024x683.jpg"
import DSC0728211024x683 from "../../assets/DSC07282-1-1024x683.jpg"
import NerminBekheit from "../../assets/NerminBekheit.webp"
import newbaner from "../../assets/newbaner.jpg"
import { useState } from "react"

export default function TeamPage() {

  // const teamMembers = [
  //   {
  //     name: "Mohamed Ali Saeed Al Kheyaili",
  //     title: "Founder & Partner, Litigating Lawyer",
  //     role: "Lawyer",
  //     image: DSC072501024x683,
  //     bio: "Mohamed Al Kheyaili is the founder and partner at Mohamed Al Kheyaili Advocates and Legal Consultants, based in Dubai, UAE. Practicing law since 2005, he is registered to appear before all courts in the UAE, including the Federal Supreme Court and the Courts of Cassation. He leads a distinguished legal team and offers expert services in multiple areas of law.",
  //     specializations: ["Civil and commercial litigation", "Criminal cases arising from commercial dealings", "Contract drafting and structuring", "Arbitration and representation in international agreements", "Legal consultation across various fields"],
  //     education: "Bachelor’s degree in Law, University of Paris 8 – France (2004)",
  //     experience: "15+ yearss",
  //     email: "mohamed@mkladvocates.com",
  //     phone: "+971 0505690005",
  //   },
  //   {
  //     name: "Ahmed Zaghloul",
  //     title: "Legal Researcher",
  //     role: "Legal Researcher",
  //     image: DSC0722231024x683,
  //     bio: "Mr. Ahmed Zaghloul is a licensed attorney registered with the Egyptian Bar Association. He holds a Bachelor's degree in Law from Alexandria University (2018) and a postgraduate diploma in Economic and Financial Sciences. Since beginning his legal career in Egypt in 2018, he has developed extensive experience across various legal disciplines. In 2021, he moved to the UAE and currently practices with Mohamed Al Kheyaili Advocates and Legal Consultants in Dubai. He is proficient in managing the full litigation cycle and navigating the digital platforms of the UAE judiciary.",
  //     specializations: ["Civil, commercial, criminal, and real estate litigation", "UAE judicial procedures (federal, local, and ADJD)", "Filing, tracking, and enforcing judgments", "Legal document preparation and case management", "Digital litigation platforms and court systems", "Bilingual legal communication (Arabic and English)"],
  //     education: "-Bachelor’s degree in Law, Alexandria University – Egypt (2018) -Postgraduate Diploma in Economic and Financial Sciences",
  //     experience: "6+ years",
  //     email: "ahmadz@mkladvocates.com",
  //     phone: "+971 0543410643",
  //   },
  //   {
  //     name: "Hazem Fathy",
  //     title: "Senior Legal Advisor / Licensed Attorney",
  //     role: "Senior Legal Advisor / Licensed Attorney",
  //     image: DSC0731811024683,
  //     bio: "Mr. Hazem Fathy Mohamed is a licensed attorney registered with the Egyptian Bar Association and an accredited legal advisor with the Legal Affairs Department of the Government of Dubai. Since 2012, he has been practicing law in the UAE through Mohamed Al Kheyaili Advocates and Legal Consultants. With experience spanning civil, commercial, and criminal law, he leads a dedicated legal team and provides high-level strategic counsel. He is particularly skilled in contract law, dispute resolution, and arbitration before major institutions such as DIAC and the Sharjah Chamber of Commerce.",
  //     specializations: ["Civil and commercial litigation", "Contract drafting, review, and structuring", "Dispute resolution and arbitration (DIAC, Sharjah Chamber of Commerce)", "Insurance, real estate, and investment disputes", "Rental and compensation claims", "Legal strategy and supervision of complex matters", "Legal services for businesses in the UAE",],
  //     education: "Bachelor of Law - Alexandria University - Egypt  - Diploma in Publick Law - Alexandria University - Egypt",
  //     experience: "12+ years",
  //     email: "hazem@mkladvocates.com",
  //     phone: "+971 0567274455",
  //   },
  //   {
  //     name: "Mohamed Awadallah Mohamed",
  //     title: "Legal Researcher",
  //     role: "Legal Researcher",
  //     image: DSC071991024x683,
  //     bio: "Mr. Mohamed Awadallah Mohamed is a legal researcher at Mohamed Al Kheyaili Advocates and Legal Consultants. With over 4 years of prior experience before joining the firm in 2021, he brings strong expertise in litigation support, legal research, and case procedures across federal and local courts in the UAE. Licensed to practice law in Sudan since 2016, he is also a certified arbitrator and a member of the Sudanese Bar Association and the Sudanese Centre for Conciliation and Arbitration. He is deeply familiar with civil, commercial, criminal, tort, and labor law.",
  //     specializations: ["Litigation support and case procedures", "Legal research and drafting", "Civil and commercial matters", "Criminal defense and tort liability", "Labor and employment disputes", "Judgment execution and cheque enforcement", "UAE legal system procedures", "Arbitration and alternative dispute resolution"],
  //     education: "Bachelor’s degree in Sharia and Law, Wadi Al-Neel University – Sudan (2015), graduated with Very Good",
  //     experience: "8+ years",
  //     email: "legal-researcher@mkladvocates.com",
  //     phone: "+971 0563533839",
  //   },
  //   {
  //     name: "Dr. Taher Mansour",
  //     title: "Senior Legal Advisor / Professor of International Law",
  //     role: "Senior Legal Advisor / Professor of International Law",
  //     image: DSC0728211024x683,
  //     bio: "Dr. Taher Mansour is a distinguished legal advisor and academic, holding a Ph.D. in Law from Ain Shams University in Egypt. He is a registered attorney with the Egyptian Bar Association and a licensed Legal Advisor accredited by the Legal Affairs Department of the Government of Dubai. Since 2019, he has been practicing law at Mohamed Al Kheyaili Advocates and Legal Consultants in Dubai, offering expert legal services in various fields. Dr. Mansour also brings over a decade of academic experience as a lecturer in International Law and Political Systems at UAE law faculties, enriching his legal practice with scholarly depth and insight.",
  //     specializations: ["International law and political systems", "Family (Sharia) law", "Commercial and civil litigation", "Real estate and corporate law", "Criminal defense and labor disputes", "Arbitration and insurance disputes", "Legal research and academic writing"],
  //     education: "-Ph.D. in Law, Ain Shams University – Egypt , -Master’s degree in Law, Ain Shams University – Egypt , -Bachelor’s degree in Law, Ain Shams University – Egypt",
  //     experience: "15+ years",
  //     email: "info@mkladvocates.com",
  //     phone: "+971 0502099188",
  //   },
  //   {
  //     name: "Nermin Bekheit",
  //     title: "Legal Researcher",
  //     role: "Legal Researcher",
  //     image: "",
  //     bio: "Ms. Nermin Bekheit is a dedicated legal Rxesearcher at Mohamed Al Kheyaili Advocates and Legal Consultants in Dubai. She holds a Bachelor's degree in Law from Mansoura University (2021) and began her legal career in Egypt, practicing from 2021 to 2023. In pursuit of professional growth, she relocated to the UAE and joined a multidisciplinary legal team. Nermin brings advanced experience in litigation procedures across federal and local courts in the UAE, including the Abu Dhabi Judicial Department. She is known for her strong client communication, case management, and coordination with legal professionals, which contribute to efficient and precise legal services.",
  //     specializations: ["Litigation support and case management", "Judicial procedures (federal and local UAE courts)", "Legal documentation and judgment enforcement", "UAE digital court systems", "Client relations and communication", "Legal support for corporate clients"],
  //     education: "Bachelor’s degree in Law, Mansoura University – Egypt (2021)",
  //     experience: "3+ years",
  //     email: "info@mkladvocates.com",
  //     phone: "+971 0581308806",
  //   },
  // ]


  const teamMembers = [
    {
      name: "Mohamed Ali Saeed Al Kheyaili",
      title: "Founder & Partner, Litigating Lawyer",
      role: "Lawyer",
      image: DSC072501024x683,
      bio: "Mohamed Al Kheyaili is the founder and partner at Mohamed Al Kheyaili Advocates and Legal Consultants, based in Dubai, UAE. Practicing law since 2005, he is registered to appear before all courts in the UAE, including the Federal Supreme Court and the Courts of Cassation. He leads a distinguished legal team and offers expert services in multiple areas of law.",
      specializations: [
        "Civil and commercial litigation",
        "Criminal cases arising from commercial dealings",
        "Contract drafting and structuring",
        "Arbitration and representation in international agreements",
        "Legal consultation across various fields"
      ],
      education: "Bachelor’s degree in Law, University of Paris 8 – France (2004)",
      experience: "15+ yearss",
      email: "mohamed@mkladvocates.com",
      phone: "+971 0505690005"
    },
    {
      name: "Dr. Taher Mansour",
      title: "Senior Legal Advisor / Professor of International Law",
      role: "Senior Legal Advisor / Professor of International Law",
      image: DSC0728211024x683,
      bio: "Dr. Taher Mansour is a distinguished legal advisor and academic, holding a Ph.D. in Law from Ain Shams University in Egypt. He is a registered attorney with the Egyptian Bar Association and a licensed Legal Advisor accredited by the Legal Affairs Department of the Government of Dubai. Since 2019, he has been practicing law at Mohamed Al Kheyaili Advocates and Legal Consultants in Dubai, offering expert legal services in various fields. Dr. Mansour also brings over a decade of academic experience as a lecturer in International Law and Political Systems at UAE law faculties, enriching his legal practice with scholarly depth and insight.",
      specializations: [
        "International law and political systems",
        "Family (Sharia) law",
        "Commercial and civil litigation",
        "Real estate and corporate law",
        "Criminal defense and labor disputes",
        "Arbitration and insurance disputes",
        "Legal research and academic writing"
      ],
      education: "-Ph.D. in Law, Ain Shams University – Egypt , -Master’s degree in Law, Ain Shams University – Egypt , -Bachelor’s degree in Law, Ain Shams University – Egypt",
      experience: "15+ years",
      email: "info@mkladvocates.com",
      phone: "+971 0502099188"
    },
    {
      name: "Hazem Fathy",
      title: "Senior Legal Advisor / Licensed Attorney",
      role: "Senior Legal Advisor / Licensed Attorney",
      image: DSC0731811024683,
      bio: "Mr. Hazem Fathy Mohamed is a licensed attorney registered with the Egyptian Bar Association and an accredited legal advisor with the Legal Affairs Department of the Government of Dubai. Since 2012, he has been practicing law in the UAE through Mohamed Al Kheyaili Advocates and Legal Consultants. With experience spanning civil, commercial, and criminal law, he leads a dedicated legal team and provides high-level strategic counsel. He is particularly skilled in contract law, dispute resolution, and arbitration before major institutions such as DIAC and the Sharjah Chamber of Commerce.",
      specializations: [
        "Civil and commercial litigation",
        "Contract drafting, review, and structuring",
        "Dispute resolution and arbitration (DIAC, Sharjah Chamber of Commerce)",
        "Insurance, real estate, and investment disputes",
        "Rental and compensation claims",
        "Legal strategy and supervision of complex matters",
        "Legal services for businesses in the UAE"
      ],
      education: "Bachelor of Law - Alexandria University - Egypt  - Diploma in Publick Law - Alexandria University - Egypt",
      experience: "12+ years",
      email: "hazem@mkladvocates.com",
      phone: "+971 0567274455"
    },
    {
      name: "Ahmed Zaghloul",
      title: "Legal Researcher",
      role: "Legal Researcher",
      image: DSC0722231024x683,
      bio: "Mr. Ahmed Zaghloul is a licensed attorney registered with the Egyptian Bar Association. He holds a Bachelor's degree in Law from Alexandria University (2018) and a postgraduate diploma in Economic and Financial Sciences. Since beginning his legal career in Egypt in 2018, he has developed extensive experience across various legal disciplines. In 2021, he moved to the UAE and currently practices with Mohamed Al Kheyaili Advocates and Legal Consultants in Dubai. He is proficient in managing the full litigation cycle and navigating the digital platforms of the UAE judiciary.",
      specializations: [
        "Civil, commercial, criminal, and real estate litigation",
        "UAE judicial procedures (federal, local, and ADJD)",
        "Filing, tracking, and enforcing judgments",
        "Legal document preparation and case management",
        "Digital litigation platforms and court systems",
        "Bilingual legal communication (Arabic and English)"
      ],
      education: "-Bachelor’s degree in Law, Alexandria University – Egypt (2018) -Postgraduate Diploma in Economic and Financial Sciences",
      experience: "6+ years",
      email: "ahmadz@mkladvocates.com",
      phone: "+971 0543410643"
    },
    {
      name: "Mohamed Awadallah Mohamed",
      title: "Legal Researcher",
      role: "Legal Researcher",
      image: DSC071991024x683,
      bio: "Mr. Mohamed Awadallah Mohamed is a legal researcher at Mohamed Al Kheyaili Advocates and Legal Consultants. With over 4 years of prior experience before joining the firm in 2021, he brings strong expertise in litigation support, legal research, and case procedures across federal and local courts in the UAE. Licensed to practice law in Sudan since 2016, he is also a certified arbitrator and a member of the Sudanese Bar Association and the Sudanese Centre for Conciliation and Arbitration. He is deeply familiar with civil, commercial, criminal, tort, and labor law.",
      specializations: [
        "Litigation support and case procedures",
        "Legal research and drafting",
        "Civil and commercial matters",
        "Criminal defense and tort liability",
        "Labor and employment disputes",
        "Judgment execution and cheque enforcement",
        "UAE legal system procedures",
        "Arbitration and alternative dispute resolution"
      ],
      education: "Bachelor’s degree in Sharia and Law, Wadi Al-Neel University – Sudan (2015), graduated with Very Good",
      experience: "8+ years",
      email: "legal-researcher@mkladvocates.com",
      phone: "+971 0563533839"
    },
    {
      name: "Nermin Bekheit",
      title: "Legal Researcher",
      role: "Legal Researcher",
      image: NerminBekheit,
      bio: "Ms. Nermin Bekheit is a dedicated legal Rxesearcher at Mohamed Al Kheyaili Advocates and Legal Consultants in Dubai. She holds a Bachelor's degree in Law from Mansoura University (2021) and began her legal career in Egypt, practicing from 2021 to 2023. In pursuit of professional growth, she relocated to the UAE and joined a multidisciplinary legal team. Nermin brings advanced experience in litigation procedures across federal and local courts in the UAE, including the Abu Dhabi Judicial Department. She is known for her strong client communication, case management, and coordination with legal professionals, which contribute to efficient and precise legal services.",
      specializations: [
        "Litigation support and case management",
        "Judicial procedures (federal and local UAE courts)",
        "Legal documentation and judgment enforcement",
        "UAE digital court systems",
        "Client relations and communication",
        "Legal support for corporate clients"
      ],
      education: "Bachelor’s degree in Law, Mansoura University – Egypt (2021)",
      experience: "3+ years",
      email: "info@mkladvocates.com",
      phone: "+971 0581308806"
    }
  ];
  
  const teamMembersArb = [
    {
      name: "محمد علي سعيد الخيلي",
      title: "المؤسس والشريك، محامي مرافعات",
      role: "محامي",
      image: DSC072501024x683,
      bio: "محمد الخيلي هو المؤسس والشريك في مكتب محمد الخيلي للمحاماة والاستشارات القانونية، ومقره دبي، الإمارات العربية المتحدة. يمارس المحاماة منذ عام 2005، وهو مسجل للمرافعة أمام جميع المحاكم في دولة الإمارات، بما في ذلك المحكمة الاتحادية العليا ومحاكم التمييز. يقود فريقًا قانونيًا متميزًا ويقدم خدمات متخصصة في عدة مجالات قانونية، كما حصل على جائزة الشارقة للتميز الإقتصادي عام 2009 لفئة الشباب من خلال مكتب محمد الخييلي للمحاماة والإستشارات القانونية.",
      specializations: ["التقاضي المدني والتجاري", "القضايا الجنائية الناتجة عن المعاملات التجارية", "صياغة العقود وهياكلها", "التحكيم والتمثيل في الاتفاقيات الدولية", "الاستشارات القانونية في مختلف المجالات"],
      education: "بكالوريوس في القانون، جامعة باريس 8 – فرنسا (2004)",
      experience: "15+ سنة",
      email: "mohamed@mkladvocates.com",
      phone: "+971 0505690005",
    },
    {
      name: "د. طاهر منصور",
      title: "مستشار قانوني أول / أستاذ القانون الدولي",
      role: "مستشار قانوني أول / أستاذ القانون الدولي",
      image: DSC0728211024x683,
      bio: "الدكتور طاهر منصور هو مستشار قانوني وأكاديمي متميز، حاصل على درجة الدكتوراه في القانون من جامعة عين شمس في مصر. مسجل كمحامٍ في نقابة المحامين المصرية، ومرخص له كمستشار قانوني معتمد من دائرة الشؤون القانونية في حكومة دبي. يعمل في مكتب محمد الخيلي للمحاماة منذ عام 2019، ويقدم خدمات قانونية متخصصة في مجالات متعددة. كما يتمتع بخبرة أكاديمية تتجاوز عشر سنوات كمحاضر في القانون الدولي والأنظمة السياسية في كليات القانون بالإمارات، مما يثري ممارسته القانونية بالعمق الأكاديمي والمعرفة المتقدمة.",
      specializations: ["القانون الدولي والأنظمة السياسية", "قانون الأحوال الشخصية (الشرعي)", "التقاضي التجاري والمدني", "قانون العقارات والشركات", "الدفاع الجنائي ومنازعات العمل", "التحكيم ومنازعات التأمين", "البحث القانوني والكتابة الأكاديمية"],
      education: "- دكتوراه في القانون، جامعة عين شمس – مصر\n- ماجستير في القانون، جامعة عين شمس – مصر\n- بكالوريوس في القانون، جامعة عين شمس – مصر",
      experience: "15+ سنة",
      email: "info@mkladvocates.com",
      phone: "+971 0502099188",
    },
    {
      name: "حازم فتحي",
      title: "مستشار قانوني أول / محامٍ مرخص",
      role: "مستشار قانوني أول / محامٍ مرخص",
      image: DSC0731811024683,
      bio: "الأستاذ حازم فتحي محمد هو محامٍ مرخص ومسجل في نقابة المحامين المصرية ومستشار قانوني معتمد من دائرة الشؤون القانونية في حكومة دبي. يعمل منذ عام 2012 في دولة الإمارات من خلال مكتب محمد الخيلي للمحاماة والاستشارات القانونية. يتمتع بخبرة كبيرة في القوانين المدنية والتجارية والجنائية، ويقود فريقًا قانونيًا متخصصًا ويوفر استشارات استراتيجية عالية المستوى، ويتميز في قوانين العقود وتسوية المنازعات والتحكيم أمام مؤسسات كبرى مثل مركز دبي للتحكيم ومركز الشارقة للتوفيق والتحكيم.",
      specializations: ["التقاضي المدني والتجاري", "صياغة العقود ومراجعتها وهياكلها", "تسوية المنازعات والتحكيم (مركز دبي للتحكيم، غرفة تجارة الشارقة)", "منازعات التأمين والعقارات والاستثمار", "مطالبات الإيجارات والتعويضات", "استراتيجيات قانونية وإشراف على القضايا المعقدة", "الخدمات القانونية للشركات في الإمارات"],
      education: "بكالوريوس في القانون - جامعة الإسكندرية - مصر - دبلوم في القانون العام - جامعة الإسكندرية - مصر",
      experience: "12+ سنة",
      email: "hazem@mkladvocates.com",
      phone: "+971 0567274455",
    },
    {
      name: "أحمد زغلول",
      title: "باحث قانوني",
      role: "باحث قانوني",
      image: DSC0722231024x683,
      bio: "الأستاذ أحمد زغلول هو محامٍ مرخص ومسجل في نقابة المحامين المصرية. حاصل على درجة البكالوريوس في القانون من جامعة الإسكندرية (2018) ودبلومة دراسات عليا في العلوم الاقتصادية والمالية. بدأ مسيرته القانونية في مصر عام 2018، ثم انتقل إلى دولة الإمارات في عام 2021 ويعمل حالياً مع مكتب محمد الخيلي للمحاماة والاستشارات القانونية في دبي. يتمتع بخبرة واسعة في دورة التقاضي الكاملة واستخدام المنصات الرقمية القضائية في الإمارات.",
      specializations: ["التقاضي المدني والتجاري والجنائي والعقاري", "إجراءات القضاء الإماراتي (الاتحادي والمحلي وأبوظبي)", "تقديم ومتابعة وتنفيذ الأحكام", "إعداد المستندات القانونية وإدارة القضايا", "الأنظمة والمنصات القضائية الرقمية", "الاتصال القانوني باللغتين العربية والإنجليزية"],
      education: "- بكالوريوس في القانون، جامعة الإسكندرية – مصر (2018)\n- دبلومة دراسات عليا في العلوم الاقتصادية والمالية",
      experience: "6+ سنوات",
      email: "ahmadz@mkladvocates.com",
      phone: "+971 0543410643",
    },

    {
      name: "محمد عوض الله محمد",
      title: "باحث قانوني",
      role: "باحث قانوني",
      image: DSC071991024x683,
      bio: "الأستاذ محمد عوض الله محمد هو باحث قانوني في مكتب محمد الخيلي للمحاماة والاستشارات القانونية. لديه أكثر من 4 سنوات من الخبرة قبل انضمامه إلى المكتب في عام 2021، ويتميز بخبرة قوية في دعم التقاضي والبحوث القانونية وإجراءات القضايا أمام المحاكم الاتحادية والمحلية في دولة الإمارات. مرخص بمزاولة المحاماة في السودان منذ عام 2016، وهو محكم معتمد وعضو في نقابة المحامين السودانيين ومركز السودان للتوفيق والتحكيم. لديه معرفة عميقة بالقوانين المدنية والتجارية والجنائية وقانون العمل والمسؤولية التقصيرية.",
      specializations: ["دعم التقاضي وإجراءات القضايا", "البحث القانوني والصياغة", "القضايا المدنية والتجارية", "الدفاع الجنائي والمسؤولية التقصيرية", "منازعات العمل والتوظيف", "تنفيذ الأحكام وإنفاذ الشيكات", "إجراءات النظام القانوني الإماراتي", "التحكيم وطرق تسوية المنازعات البديلة"],
      education: "بكالوريوس في الشريعة والقانون، جامعة وادي النيل – السودان (2015)، بتقدير جيد جداً",
      experience: "8+ سنوات",
      email: "legal-researcher@mkladvocates.com",
      phone: "+971 0563533839",
    },

    {
      name: "نرمين بخيت",
      title: "باحث قانوني",
      role: "باحث قانوني",
      image: "",
      bio: "الأستاذة نرمين بخيت هي باحثة قانونية تعمل  في مكتب محمد الخيلي للمحاماة والاستشارات القانونية في دبي. حاصلة على بكالوريوس في القانون من جامعة المنصورة (2021)، وبدأت مسيرتها القانونية في مصر من عام 2021 حتى 2023. سعيًا للنمو المهني، انتقلت إلى الإمارات وانضمت إلى فريق قانوني متعدد التخصصات. تتمتع بخبرة متقدمة في إجراءات التقاضي في المحاكم الاتحادية والمحلية، بما في ذلك دائرة القضاء في أبوظبي. معروفة بقدرتها العالية على التواصل مع العملاء، وإدارة القضايا، والتنسيق مع المحامين، مما يساهم في تقديم خدمات قانونية دقيقة وفعالة.",
      specializations: ["دعم التقاضي وإدارة القضايا", "الإجراءات القضائية (المحاكم الاتحادية والمحلية في الإمارات)", "توثيق المستندات القانونية وتنفيذ الأحكام", "الأنظمة القضائية الرقمية في الإمارات", "العلاقات والتواصل مع العملاء", "الدعم القانوني للشركات"],
      education: "بكالوريوس في القانون، جامعة المنصورة – مصر (2021)",
      experience: "3+ سنوات",
      email: "info@mkladvocates.com",
      phone: "+971 0581308806",
    },
  ];
  // const teamMembersArb = [
  //   {
  //     name: "محمد علي سعيد الخيلي",
  //     title: "المؤسس والشريك، محامي مرافعات",
  //     role: "محامي",
  //     image: DSC072501024x683,
  //     bio: "محمد الخيلي هو المؤسس والشريك في مكتب محمد الخيلي للمحاماة والاستشارات القانونية، ومقره دبي، الإمارات العربية المتحدة. يمارس المحاماة منذ عام 2005، وهو مسجل للمرافعة أمام جميع المحاكم في دولة الإمارات، بما في ذلك المحكمة الاتحادية العليا ومحاكم التمييز. يقود فريقًا قانونيًا متميزًا ويقدم خدمات متخصصة في عدة مجالات قانونية، كما حصل على جائزة الشارقة للتميز الإقتصادي عام 2009 لفئة الشباب من خلال مكتب محمد الخييلي للمحاماة والإستشارات القانونية.",
  //     specializations: ["التقاضي المدني والتجاري", "القضايا الجنائية الناتجة عن المعاملات التجارية", "صياغة العقود وهياكلها", "التحكيم والتمثيل في الاتفاقيات الدولية", "الاستشارات القانونية في مختلف المجالات"],
  //     education: "بكالوريوس في القانون، جامعة باريس 8 – فرنسا (2004)",
  //     experience: "15+ سنة",
  //     email: "mohamed@mkladvocates.com",
  //     phone: "+971 0505690005",
  //   },
  //   {
  //     name: "أحمد زغلول",
  //     title: "باحث قانوني",
  //     role: "باحث قانوني",
  //     image: DSC0722231024x683,
  //     bio: "الأستاذ أحمد زغلول هو محامٍ مرخص ومسجل في نقابة المحامين المصرية. حاصل على درجة البكالوريوس في القانون من جامعة الإسكندرية (2018) ودبلومة دراسات عليا في العلوم الاقتصادية والمالية. بدأ مسيرته القانونية في مصر عام 2018، ثم انتقل إلى دولة الإمارات في عام 2021 ويعمل حالياً مع مكتب محمد الخيلي للمحاماة والاستشارات القانونية في دبي. يتمتع بخبرة واسعة في دورة التقاضي الكاملة واستخدام المنصات الرقمية القضائية في الإمارات.",
  //     specializations: ["التقاضي المدني والتجاري والجنائي والعقاري", "إجراءات القضاء الإماراتي (الاتحادي والمحلي وأبوظبي)", "تقديم ومتابعة وتنفيذ الأحكام", "إعداد المستندات القانونية وإدارة القضايا", "الأنظمة والمنصات القضائية الرقمية", "الاتصال القانوني باللغتين العربية والإنجليزية"],
  //     education: "- بكالوريوس في القانون، جامعة الإسكندرية – مصر (2018)\n- دبلومة دراسات عليا في العلوم الاقتصادية والمالية",
  //     experience: "6+ سنوات",
  //     email: "ahmadz@mkladvocates.com",
  //     phone: "+971 0543410643",
  //   },
  //   {
  //     name: "حازم فتحي",
  //     title: "مستشار قانوني أول / محامٍ مرخص",
  //     role: "مستشار قانوني أول / محامٍ مرخص",
  //     image: DSC0731811024683,
  //     bio: "الأستاذ حازم فتحي محمد هو محامٍ مرخص ومسجل في نقابة المحامين المصرية ومستشار قانوني معتمد من دائرة الشؤون القانونية في حكومة دبي. يعمل منذ عام 2012 في دولة الإمارات من خلال مكتب محمد الخيلي للمحاماة والاستشارات القانونية. يتمتع بخبرة كبيرة في القوانين المدنية والتجارية والجنائية، ويقود فريقًا قانونيًا متخصصًا ويوفر استشارات استراتيجية عالية المستوى، ويتميز في قوانين العقود وتسوية المنازعات والتحكيم أمام مؤسسات كبرى مثل مركز دبي للتحكيم ومركز الشارقة للتوفيق والتحكيم.",
  //     specializations: ["التقاضي المدني والتجاري", "صياغة العقود ومراجعتها وهياكلها", "تسوية المنازعات والتحكيم (مركز دبي للتحكيم، غرفة تجارة الشارقة)", "منازعات التأمين والعقارات والاستثمار", "مطالبات الإيجارات والتعويضات", "استراتيجيات قانونية وإشراف على القضايا المعقدة", "الخدمات القانونية للشركات في الإمارات"],
  //     education: "بكالوريوس في القانون - جامعة الإسكندرية - مصر - دبلوم في القانون العام - جامعة الإسكندرية - مصر",
  //     experience: "12+ سنة",
  //     email: "hazem@mkladvocates.com",
  //     phone: "+971 0567274455",
  //   },
  //   {
  //     name: "محمد عوض الله محمد",
  //     title: "باحث قانوني",
  //     role: "باحث قانوني",
  //     image: DSC071991024x683,
  //     bio: "الأستاذ محمد عوض الله محمد هو باحث قانوني في مكتب محمد الخيلي للمحاماة والاستشارات القانونية. لديه أكثر من 4 سنوات من الخبرة قبل انضمامه إلى المكتب في عام 2021، ويتميز بخبرة قوية في دعم التقاضي والبحوث القانونية وإجراءات القضايا أمام المحاكم الاتحادية والمحلية في دولة الإمارات. مرخص بمزاولة المحاماة في السودان منذ عام 2016، وهو محكم معتمد وعضو في نقابة المحامين السودانيين ومركز السودان للتوفيق والتحكيم. لديه معرفة عميقة بالقوانين المدنية والتجارية والجنائية وقانون العمل والمسؤولية التقصيرية.",
  //     specializations: ["دعم التقاضي وإجراءات القضايا", "البحث القانوني والصياغة", "القضايا المدنية والتجارية", "الدفاع الجنائي والمسؤولية التقصيرية", "منازعات العمل والتوظيف", "تنفيذ الأحكام وإنفاذ الشيكات", "إجراءات النظام القانوني الإماراتي", "التحكيم وطرق تسوية المنازعات البديلة"],
  //     education: "بكالوريوس في الشريعة والقانون، جامعة وادي النيل – السودان (2015)، بتقدير جيد جداً",
  //     experience: "8+ سنوات",
  //     email: "legal-researcher@mkladvocates.com",
  //     phone: "+971 0563533839",
  //   },
  //   {
  //     name: "د. طاهر منصور",
  //     title: "مستشار قانوني أول / أستاذ القانون الدولي",
  //     role: "مستشار قانوني أول / أستاذ القانون الدولي",
  //     image: DSC0728211024x683,
  //     bio: "الدكتور طاهر منصور هو مستشار قانوني وأكاديمي متميز، حاصل على درجة الدكتوراه في القانون من جامعة عين شمس في مصر. مسجل كمحامٍ في نقابة المحامين المصرية، ومرخص له كمستشار قانوني معتمد من دائرة الشؤون القانونية في حكومة دبي. يعمل في مكتب محمد الخيلي للمحاماة منذ عام 2019، ويقدم خدمات قانونية متخصصة في مجالات متعددة. كما يتمتع بخبرة أكاديمية تتجاوز عشر سنوات كمحاضر في القانون الدولي والأنظمة السياسية في كليات القانون بالإمارات، مما يثري ممارسته القانونية بالعمق الأكاديمي والمعرفة المتقدمة.",
  //     specializations: ["القانون الدولي والأنظمة السياسية", "قانون الأحوال الشخصية (الشرعي)", "التقاضي التجاري والمدني", "قانون العقارات والشركات", "الدفاع الجنائي ومنازعات العمل", "التحكيم ومنازعات التأمين", "البحث القانوني والكتابة الأكاديمية"],
  //     education: "- دكتوراه في القانون، جامعة عين شمس – مصر\n- ماجستير في القانون، جامعة عين شمس – مصر\n- بكالوريوس في القانون، جامعة عين شمس – مصر",
  //     experience: "15+ سنة",
  //     email: "info@mkladvocates.com",
  //     phone: "+971 0502099188",
  //   },
  //   {
  //     name: "نرمين بخيت",
  //     title: "باحث قانوني",
  //     role: "باحث قانوني",
  //     image: "",
  //     bio: "الأستاذة نرمين بخيت هي باحثة قانونية تعمل  في مكتب محمد الخيلي للمحاماة والاستشارات القانونية في دبي. حاصلة على بكالوريوس في القانون من جامعة المنصورة (2021)، وبدأت مسيرتها القانونية في مصر من عام 2021 حتى 2023. سعيًا للنمو المهني، انتقلت إلى الإمارات وانضمت إلى فريق قانوني متعدد التخصصات. تتمتع بخبرة متقدمة في إجراءات التقاضي في المحاكم الاتحادية والمحلية، بما في ذلك دائرة القضاء في أبوظبي. معروفة بقدرتها العالية على التواصل مع العملاء، وإدارة القضايا، والتنسيق مع المحامين، مما يساهم في تقديم خدمات قانونية دقيقة وفعالة.",
  //     specializations: ["دعم التقاضي وإدارة القضايا", "الإجراءات القضائية (المحاكم الاتحادية والمحلية في الإمارات)", "توثيق المستندات القانونية وتنفيذ الأحكام", "الأنظمة القضائية الرقمية في الإمارات", "العلاقات والتواصل مع العملاء", "الدعم القانوني للشركات"],
  //     education: "بكالوريوس في القانون، جامعة المنصورة – مصر (2021)",
  //     experience: "3+ سنوات",
  //     email: "info@mkladvocates.com",
  //     phone: "+971 0581308806",
  //   },
  // ];

  const [language, setLanguage] = useState<"en" | "ar">("en");

  const team = language === "en" ? teamMembers : teamMembersArb;



  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {/* <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 lg:py-24"> */}
      <section
        className="bg-cover bg-center text-white py-16 lg:py-24"
        style={{ backgroundImage: `url(${newbaner.src})` }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* <Badge className="mb-6 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2">Our Legal Team</Badge> */}
            {/* <h1 className="text-4xl lg:text-5xl font-bold mb-6">Meet Our Expert Legal Professionals</h1> */}
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Meet Our Team</h1>
            {/* <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our team of experienced lawyers and legal consultants brings together diverse expertise and deep knowledge
              of UAE law to serve our clients with excellence and dedication.
            </p> */}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-2">5+</div>
              <div className="text-gray-600">Legal Experts</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-2">50+</div>
              <div className="text-gray-600">Years Combined Experience</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-2">9+</div>
              <div className="text-gray-600">Practice Areas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Our Legal Professionals</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get to know the experienced legal minds behind our success. Each team member brings unique expertise and a
              commitment to delivering exceptional legal services.
            </p>
          </div>
          <div className="container mx-auto px-4 py-4 flex justify-end gap-4">
            <Button
              variant={language === "en" ? "default" : "outline"}
              onClick={() => setLanguage("en")}
            >
              English
            </Button>
            <Button
              variant={language === "ar" ? "default" : "outline"}
              onClick={() => setLanguage("ar")}
            >
              العربية
            </Button>
          </div>
          <div className="space-y-12">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}>
                    <div className={`relative ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                      <Image
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        width={400}
                        height={400}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div
                      className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? "lg:col-start-1" : ""}`}
                    >
                      <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-200 w-fit">{member.role}</Badge>
                      <h3
                        style={{
                          direction: language === "ar" ? "rtl" : "ltr",
                          textAlign: language === "ar" ? "right" : "left",
                        }}
                        className="text-2xl font-bold mb-2"
                      >
                        {member.name}
                      </h3>
                      <p style={{
                        direction: language === "ar" ? "rtl" : "ltr",
                        textAlign: language === "ar" ? "right" : "left",
                      }}
                        className="text-xl font-semibold mb-1 text-amber-600">{member.title}</p>
                      <p
                        dir={language === "ar" ? "rtl" : "ltr"}
                        className="mb-6 leading-relaxed text-justify"
                        style={{ color: "#4B5563" }}
                      >
                        {member.bio}
                      </p>

                      <div className="mb-6">
                        <h4
                          style={{
                            direction: language === "ar" ? "rtl" : "ltr",
                            textAlign: language === "ar" ? "right" : "left",
                          }}
                          className="font-semibold text-slate-900 mb-3">
                          {language === "en" ? "Specializations:" : "التخصصات:"}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {member.specializations.map((spec, specIndex) => (
                            <Badge key={specIndex} variant="outline" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 mb-6 text-sm">
                        <div>
                          <span className="font-semibold text-slate-900">
                            {language === "en" ? "Education:" : "التعليم:"}
                          </span>
                          <p className="text-gray-600">{member.education}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-900">
                            {language === "en" ? "Experience:" : "الخبرة:"}
                          </span>
                          <p className="text-gray-600">{member.experience}</p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span className="text-xs">{member.email}</span>
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span className="text-xs">{member.phone}</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-amber-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Work with Our Expert Team?</h2>
            <p className="text-xl mb-8 opacity-90">
              Schedule a consultation with our experienced legal professionals and discover how we can help you achieve
              your legal objectives with confidence and expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="bg-white text-amber-600 hover:bg-gray-100">
                {/* <Link href="/book-appointment">Book Consultation</Link> */}
                <Link href="#">Book Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white text-amber-600 hover:bg-gray-100"
              >
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
