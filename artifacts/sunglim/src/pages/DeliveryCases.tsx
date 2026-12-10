import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, CalendarDays, Package, Search } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

interface DeliveryCase {
  id: number;
  schoolName: string;
  deliveryDate: string;
  modelNames: string;
  imageUrl: string | null;
  note?: string | null;
}

const DELIVERY_CASES: DeliveryCase[] = [
  // 최신순
  { id: 130, schoolName: "화잠초등학교",       deliveryDate: "2026-12-05", modelNames: "SLD-1757-B,SLC-1657", imageUrl: "/images/delivery/화잠초등학교_20261205.jpg" },
  { id: 129, schoolName: "성일여자고등학교", deliveryDate: "2026-11-28", modelNames: "SLD-17577-B,SLC-16597", imageUrl: "/images/delivery/성일여자고등학교_20261128.jpg" },
  { id: 128, schoolName: "서이초등학교",       deliveryDate: "2026-11-27", modelNames: "SLD-0773,SLC-0656",   imageUrl: "/images/delivery/서이초등학교_20261127.jpg" },
  { id: 127, schoolName: "한밭중학교",         deliveryDate: "2026-11-25", modelNames: "SLD-0714,SLC-0853",   imageUrl: "/images/delivery/한밭중학교_20261125.jpg" },
  { id: 126, schoolName: "경기상업고등학교",   deliveryDate: "2026-11-23", modelNames: "SLD-2712-A",         imageUrl: "/images/delivery/경기상업고등학교_20261123.jpg" },
  { id: 125, schoolName: "초당중학교",         deliveryDate: "2026-11-21", modelNames: "SLD-17727,SLC-16597",   imageUrl: "/images/delivery/초당중학교_20261121.jpg" },
  { id: 124, schoolName: "사직여자고등학교",   deliveryDate: "2026-11-21", modelNames: "SLD-17577-B,SLC-16577", imageUrl: "/images/delivery/사직여자고등학교_20261121.jpg" },
  { id: 123, schoolName: "신라중학교",         deliveryDate: "2026-11-20", modelNames: "SLD-17577,SLC-16577D", imageUrl: "/images/delivery/신라중학교_20261120.jpg" },
  { id: 122, schoolName: "거제여자중학교",     deliveryDate: "2026-11-20", modelNames: "SLD-0757,SLC-0656",    imageUrl: "/images/delivery/거제여자중학교_20261120.jpg" },
  { id: 121, schoolName: "송우중학교",         deliveryDate: "2026-11-19", modelNames: "SLD-17127-B,SLC-16577", imageUrl: "/images/delivery/송우중학교_20261119.jpg" },
  { id: 120, schoolName: "신원중학교",         deliveryDate: "2026-11-18", modelNames: "SLD-17577,SLC-16577",  imageUrl: "/images/delivery/신원중학교_20261118.jpg" },
  { id: 119, schoolName: "가림초등학교",       deliveryDate: "2026-11-09", modelNames: "SLD-1772,SLC-1657",     imageUrl: "/images/delivery/가림초등학교_20261109.jpg" },
  { id: 118, schoolName: "전의초등학교",       deliveryDate: "2026-11-03", modelNames: "SLD-0773,SLC-1657",     imageUrl: "/images/delivery/전의초등학교_20261103.jpg" },
  { id: 117, schoolName: "장승중학교",         deliveryDate: "2026-10-27", modelNames: "SLD-17127,SLC-16577",   imageUrl: "/images/delivery/장승중학교_20261027.jpg" },
  { id: 116, schoolName: "갈매중학교",         deliveryDate: "2026-10-23", modelNames: "SLD-0725,SLC-0659",     imageUrl: "/images/delivery/갈매중학교_20261023.jpg" },
  { id: 115, schoolName: "오포고등학교",        deliveryDate: "2026-10-22", modelNames: "SLD-2413-A",            imageUrl: "/images/delivery/오포고등학교_20261022.jpg" },
  { id: 114, schoolName: "잠신고등학교",       deliveryDate: "2026-10-21", modelNames: "SLD-0757-L,SLC-06567",  imageUrl: "/images/delivery/잠신고등학교_20261021.jpg" },
  { id: 113, schoolName: "화담고등학교",       deliveryDate: "2026-10-21", modelNames: "SLD-07737,SLC-06567",   imageUrl: "/images/delivery/화담고등학교_20261021.jpg" },
  { id: 112, schoolName: "마석중학교",         deliveryDate: "2026-10-19", modelNames: "SLD-1712-B,SLC-16597",  imageUrl: "/images/delivery/마석중학교_20261019.jpg" },
  { id: 111, schoolName: "화접중학교",          deliveryDate: "2026-10-14", modelNames: "SLD-0714C-B,SLC-0659",   imageUrl: "/images/delivery/화접중학교_20261014.jpg" },
  { id: 110, schoolName: "이목중학교",          deliveryDate: "2026-10-12", modelNames: "SLD-2413-A",            imageUrl: "/images/delivery/이목중학교_20261012.jpg" },
  { id: 109, schoolName: "강원외국어고등학교",  deliveryDate: "2026-10-01", modelNames: "SLD-2413-A",            imageUrl: "/images/delivery/강원외국어고등학교_20261001.jpg" },
  { id: 108, schoolName: "경상북도 영덕군 미래인재양성관", deliveryDate: "2026-09-28", modelNames: "SLD-2712-A", imageUrl: "/images/delivery/미래인재양성관_20260928.jpg" },
  { id: 107, schoolName: "세종과학고등학교",   deliveryDate: "2026-09-28", modelNames: "SLD-0757,SLC-0656",      imageUrl: "/images/delivery/세종과학고등학교_20260928.jpg" },
  { id: 106, schoolName: "학현초등학교",       deliveryDate: "2026-09-19", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/학현초등학교_20260919.jpg" },
  { id: 105, schoolName: "광명고등학교",       deliveryDate: "2026-09-17", modelNames: "SLD-0752,SLC-0656",      imageUrl: "/images/delivery/광명고등학교_20260917.jpg" },
  { id: 104, schoolName: "죽향초등학교",       deliveryDate: "2026-09-09", modelNames: "SLD-0714,SLC-0656",      imageUrl: "/images/delivery/죽향초등학교_20260909.jpg" },
  { id: 103, schoolName: "양정고등학교",       deliveryDate: "2026-09-04", modelNames: "SLD-17577,SLC-16577D",  imageUrl: "/images/delivery/양정고등학교_20260904.jpg" },
  { id: 102, schoolName: "한별초등학교",       deliveryDate: "2026-09-04", modelNames: "SLD-1712,SLC-1657",     imageUrl: "/images/delivery/한별초등학교_20260904.jpg" },
  { id: 101, schoolName: "인천윤슬초등학교",   deliveryDate: "2026-09-03", modelNames: "SLD-0773,SLC-1657",     imageUrl: "/images/delivery/인천윤슬초등학교_20260903.jpg" },
  { id: 100, schoolName: "의정부고등학교 외 11개 학교", deliveryDate: "2026-08-31", modelNames: "SLC-8",               imageUrl: "/images/delivery/의정부고등학교_20260831.jpg", note: "상우고, 송양고, 송현고, 호원고, 효자고, 부용고, 동대부속영석고, 포천일고, 송우고, 동남고, 포천여중 등 납품" },
  { id: 99, schoolName: "인창초등학교",          deliveryDate: "2026-08-28", modelNames: "SLD-1757,SLC-1657",       imageUrl: "/images/delivery/인창초등학교_20260828.jpg" },
  { id: 98, schoolName: "광릉초등학교",          deliveryDate: "2026-08-26", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/광릉초등학교_20260826.jpg" },
  { id: 97, schoolName: "동성초등학교",          deliveryDate: "2026-08-26", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/동성초등학교_20260826.jpg" },
  { id: 96, schoolName: "감만중학교",            deliveryDate: "2026-08-25", modelNames: "SLD-0757-B,SLC-0656",     imageUrl: "/images/delivery/감만중학교_20260825.jpg" },
  { id: 95, schoolName: "지산고등학교",          deliveryDate: "2026-08-24", modelNames: "SLD-17577,SLC-16597",     imageUrl: "/images/delivery/지산고등학교_20260824.jpg" },
  { id: 94, schoolName: "기흥중학교",            deliveryDate: "2026-08-20", modelNames: "SLD-17127-B,SLC-16577",   imageUrl: "/images/delivery/기흥중학교_20260820.jpg" },
  { id: 93, schoolName: "남양주장승초등학교",     deliveryDate: "2026-08-20", modelNames: "SLD-0773,SLC-0656",       imageUrl: "/images/delivery/남양주장승초등학교_20260820.jpg" },
  { id: 92, schoolName: "부산진여자고등학교",   deliveryDate: "2026-08-12", modelNames: "SLD-17577,SLC-16577D",   imageUrl: "/images/delivery/부산진여자고등학교_20260812.jpg" },
  { id: 91, schoolName: "성동공업고등학교",   deliveryDate: "2026-08-07", modelNames: "SLD-07737,SLC-06567",    imageUrl: "/images/delivery/성동공업고등학교_20260807.jpg" },
  { id: 90, schoolName: "온천중학교",          deliveryDate: "2026-08-11", modelNames: "SLD-0757,SLC-0656",      imageUrl: "/images/delivery/온천중학교_20260811.jpg" },
  { id: 89, schoolName: "성서중학교",          deliveryDate: "2026-08-07", modelNames: "SLD-0757C,SLC-0656",     imageUrl: "/images/delivery/성서중학교_20260811.jpg" },
  { id: 88, schoolName: "남동중학교",          deliveryDate: "2026-08-07", modelNames: "SLD-17727,SLC-16577",    imageUrl: "/images/delivery/남동중학교_20260807.jpg" },
  { id: 87, schoolName: "창의경영고등학교",   deliveryDate: "2026-08-06", modelNames: "SLD-17127,SLC-16577",    imageUrl: "/images/delivery/창의경영고등학교_20260806.jpg" },
  { id: 86, schoolName: "대지초등학교",      deliveryDate: "2026-08-06", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/대지초등학교_20260806.jpg" },
  { id: 85, schoolName: "계성여자고등학교",   deliveryDate: "2026-08-06", modelNames: "SLD-17577-B,SLC-16577",  imageUrl: "/images/delivery/계성여자고등학교_20260806.jpg" },
  { id: 84, schoolName: "신호중학교",        deliveryDate: "2026-08-05", modelNames: "SLD-17577,SLC-16577",    imageUrl: "/images/delivery/신호중학교_20260805.jpg" },
  { id: 83, schoolName: "당정중학교",        deliveryDate: "2026-07-31", modelNames: "SLD-17127,SLC-16577D",   imageUrl: "/images/delivery/당정중학교_20260731.jpg" },
  { id: 82, schoolName: "장내중학교",        deliveryDate: "2026-07-29", modelNames: "SLD-17727-B,SLC-16577",  imageUrl: "/images/delivery/장내중학교_20260729.jpg" },
  { id: 81, schoolName: "파장초등학교",      deliveryDate: "2026-07-28", modelNames: "SLD-0773C,SLC-0656",     imageUrl: "/images/delivery/파장초등학교_20260728.jpg" },
  { id: 80, schoolName: "용인솔빛초등학교",   deliveryDate: "2026-07-22", modelNames: "SLD-0773C,SLC-0656",     imageUrl: "/images/delivery/용인솔빛초등학교_20260722.jpg" },
  { id: 79, schoolName: "반안중학교",        deliveryDate: "2026-07-21", modelNames: "SLD-0757,SLC-0657",      imageUrl: "/images/delivery/반안중학교_20260721.jpg" },
  { id: 78, schoolName: "기산초등학교",      deliveryDate: "2026-07-12", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/기산초등학교_20260712.jpg" },
  { id: 77, schoolName: "일산고등학교",      deliveryDate: "2026-07-10", modelNames: "SLD-0773C-B,SLC-16577",  imageUrl: "/images/delivery/일산고등학교_20260710.jpg" },
  { id: 76, schoolName: "효성초등학교",      deliveryDate: "2026-07-10", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/효성초등학교_20260710.jpg" },
  { id: 75, schoolName: "양주고등학교",      deliveryDate: "2026-07-04", modelNames: "SLD-17127,SLC-16577",    imageUrl: "/images/delivery/양주고등학교_20260704.jpg" },
  { id: 74, schoolName: "중일초등학교",      deliveryDate: "2026-06-27", modelNames: "SLD-0714,SLC-0656",      imageUrl: "/images/delivery/중일초등학교_20260627.jpg" },
  { id: 73, schoolName: "감만중학교",        deliveryDate: "2026-06-23", modelNames: "SLD-0757-B,SLC-0656",    imageUrl: "/images/delivery/감만중학교_20260623.jpg" },
  { id: 72, schoolName: "수원신곡초등학교", deliveryDate: "2026-06-20", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/수원신곡초등학교_20260620.jpg" },
  { id: 71, schoolName: "인천관교초등학교",  deliveryDate: "2026-06-17", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/인천관교초등학교_20260617.jpg" },
  { id: 70, schoolName: "인천사리울중학교", deliveryDate: "2026-06-14", modelNames: "SLD-17577-B,SLC-16577",   imageUrl: "/images/delivery/인천사리울중학교_20260614.jpg" },
  { id: 69, schoolName: "동의중학교",        deliveryDate: "2026-06-09", modelNames: "SLD-0757,SLC-0656",      imageUrl: "/images/delivery/동의중학교_20260609.jpg" },
  { id: 68, schoolName: "덕정고등학교",      deliveryDate: "2026-06-06", modelNames: "SLD-0757-L,SLC-0657-L",  imageUrl: "/images/delivery/덕정고등학교_20260606.jpg" },
  { id: 67, schoolName: "금광중학교",        deliveryDate: "2026-06-04", modelNames: "SLD-0714-B,SLC-0656",    imageUrl: "/images/delivery/금광중학교_20260604.jpg" },
  { id: 66, schoolName: "검바위초등학교",    deliveryDate: "2026-06-01", modelNames: "SLD-0773,SLC-0657",      imageUrl: "/images/delivery/검바위초등학교_20260601.jpg" },
  { id: 65, schoolName: "인천공항초등학교",  deliveryDate: "2026-05-23", modelNames: "SLD-1772,SLC-1657",      imageUrl: "/images/delivery/인천공항초등학교_20260523.jpg" },
  { id: 64, schoolName: "도래울고등학교",    deliveryDate: "2026-05-23", modelNames: "SLD-17727,SLC-16577",    imageUrl: "/images/delivery/도래울고등학교_20260523.jpg" },
  { id: 63, schoolName: "만덕중학교",        deliveryDate: "2026-05-22", modelNames: "SLD-0757,SLC-0657",      imageUrl: "/images/delivery/만덕중학교_20260522.jpg" },
  { id: 62, schoolName: "강북중학교",        deliveryDate: "2026-05-09", modelNames: "SLD-0773C-B,SLC-0656",   imageUrl: "/images/delivery/강북중학교_20260509.jpg" },
  { id: 61, schoolName: "신기중학교",        deliveryDate: "2026-05-01", modelNames: "SLD-17517,SLC-16577",    imageUrl: "/images/delivery/신기중학교_20260501.jpg" },
  { id: 60, schoolName: "고양중학교",        deliveryDate: "2026-04-30", modelNames: "SLD-17727,SLC-16577",    imageUrl: "/images/delivery/고양중학교_20260430.jpg" },
  { id: 59, schoolName: "선인국제중학교",    deliveryDate: "2026-04-16", modelNames: "SLD-0725,SLC-0604",      imageUrl: "/images/delivery/선인국제중학교_20260416.jpg" },
  { id: 58, schoolName: "솔빛중학교",        deliveryDate: "2026-04-15", modelNames: "SLD-0773C-B,SLC-0656",   imageUrl: "/images/delivery/솔빛중학교_20260415.jpg" },
  { id: 57, schoolName: "새동초등학교",      deliveryDate: "2026-04-15", modelNames: "SLD-0773C,SLC-0657",     imageUrl: "/images/delivery/새동초등학교_20260415.jpg" },
  { id: 55, schoolName: "구로중학교",        deliveryDate: "2026-03-24", modelNames: "SLD-0773,SLC-0653",      imageUrl: "/images/delivery/구로중학교_20260324.jpg" },
  { id: 54, schoolName: "삼일고등학교",      deliveryDate: "2026-03-23", modelNames: "SLD-0757-L,SLC-06567",   imageUrl: "/images/delivery/삼일고등학교_20260323.jpg" },
  { id: 38, schoolName: "신도림고등학교",    deliveryDate: "2026-03-18", modelNames: "SLD-0773,SLC-0653",      imageUrl: "/images/delivery/신도림고등학교_20260318.jpg" },
  { id: 41, schoolName: "서울여자고등학교", deliveryDate: "2026-03-17", modelNames: "SLD-0714,SLC-0853",      imageUrl: "/images/delivery/서울여자고등학교_20260317.jpg" },
  { id: 40, schoolName: "오마초등학교",      deliveryDate: "2026-03-16", modelNames: "SLD-0773C,SLC-0656",     imageUrl: "/images/delivery/오마초등학교_20260316.jpg" },
  { id: 39, schoolName: "서해고등학교",      deliveryDate: "2026-03-14", modelNames: "SLD-17577-B,SLC-16557D", imageUrl: "/images/delivery/서해고등학교_20260314.jpg" },
  { id: 44, schoolName: "조종고등학교",      deliveryDate: "2026-03-11", modelNames: "SLD-0757-L,SLC-0657-L",  imageUrl: "/images/delivery/조종고등학교_20260311.jpg" },
  { id: 42, schoolName: "인천생활과학고등학교", deliveryDate: "2026-03-10", modelNames: "SLD-0757-B,SLC-0657",  imageUrl: "/images/delivery/인천생활과학고등학교_20260310.jpg" },
  { id: 43, schoolName: "중원중학교",        deliveryDate: "2026-03-10", modelNames: "SLD-0714,SLC-0657",      imageUrl: "/images/delivery/중원중학교_20260310.jpg" },
  { id: 47, schoolName: "잠일고등학교",      deliveryDate: "2026-03-09", modelNames: "SLD-0773,SLC-0653",      imageUrl: "/images/delivery/잠일고등학교_20260309.jpg" },
  { id: 46, schoolName: "인천윤슬초등학교",  deliveryDate: "2026-03-05", modelNames: "SLD-0773,SLC-1657",      imageUrl: "/images/delivery/인천윤슬초등학교_20260305.jpg" },
  { id: 45, schoolName: "인화여자중학교",    deliveryDate: "2026-03-04", modelNames: "SLD-0773,SLC-0657-L",    imageUrl: "/images/delivery/인화여자중학교_20260304.jpg" },
  { id: 51, schoolName: "인주중학교",        deliveryDate: "2026-03-04", modelNames: "SLD-0773,SLC-0657",      imageUrl: "/images/delivery/인주중학교_20260304.jpg" },
  { id: 50, schoolName: "의정부신곡초등학교", deliveryDate: "2026-03-04", modelNames: "SLD-0725,SLC-0604",     imageUrl: "/images/delivery/의정부신곡초등학교_20260304.jpg" },
  { id: 49, schoolName: "수주중학교",        deliveryDate: "2026-03-04", modelNames: "SLD-0725,SLC-0604",      imageUrl: "/images/delivery/수주중학교_20260304.jpg" },
  { id: 48, schoolName: "부곡여자중학교",    deliveryDate: "2026-02-25", modelNames: "SLD-0757,SLC-0657",      imageUrl: "/images/delivery/부곡여자중학교_20260225.jpg" },
  { id: 53, schoolName: "천마중학교",        deliveryDate: "2026-02-24", modelNames: "SLD-0773C,SLC-0656",     imageUrl: "/images/delivery/천마중학교_20260224.jpg" },
  { id: 52, schoolName: "이천마장중학교",    deliveryDate: "2026-02-23", modelNames: "SLD-0725,SLC-0657",      imageUrl: "/images/delivery/이천마장중학교_20260223.jpg" },
  { id: 37, schoolName: "인천윤슬초등학교",  deliveryDate: "2026-02-21", modelNames: "SLD-0773,SLC-1657",      imageUrl: "/images/delivery/인천윤슬초등학교_20260221.jpg" },
  { id: 36, schoolName: "용인솔빛초등학교", deliveryDate: "2026-02-20", modelNames: "SLD-0773C,SLC-0657",     imageUrl: "/images/delivery/용인솔빛초등학교_20260220.jpg" },
  { id: 35, schoolName: "다율초등학교",      deliveryDate: "2026-02-20", modelNames: "SLD-0714,SLC-0656",      imageUrl: "/images/delivery/다율초등학교_20260220.jpg" },
  { id: 34, schoolName: "고촌중학교",        deliveryDate: "2026-02-20", modelNames: "SLD-0773-B,SLC-0653",    imageUrl: "/images/delivery/고촌중학교_20260220.jpg" },
  { id: 33, schoolName: "창동초등학교",      deliveryDate: "2026-02-19", modelNames: "SLD-0714,SLC-0653",      imageUrl: "/images/delivery/창동초등학교_20260219.jpg" },
  { id: 32, schoolName: "새동초등학교",      deliveryDate: "2026-02-13", modelNames: "SLD-0773C,SLC-0657",     imageUrl: "/images/delivery/새동초등학교_20260213.jpg" },
  { id: 31, schoolName: "시흥장현초등학교",  deliveryDate: "2026-02-12", modelNames: "SLD-0773,SLC-0656",      imageUrl: "/images/delivery/시흥장현초등학교_20260212.jpg" },
  { id: 30, schoolName: "옥빛고등학교",      deliveryDate: "2026-02-11", modelNames: "SLD-0714,SLC-0653",      imageUrl: "/images/delivery/옥빛고등학교_20260211.jpg" },
  { id: 29, schoolName: "소하초등학교",      deliveryDate: "2026-02-11", modelNames: "SLD-0773,SLC-0653",      imageUrl: "/images/delivery/소하초등학교_20260211.jpg" },
  { id: 28, schoolName: "해운대중학교",      deliveryDate: "2026-02-10", modelNames: "SLD-0757-L,SLC-0657-L",  imageUrl: "/images/delivery/해운대중학교_20260210.jpg" },
  { id: 27, schoolName: "화성반월고등학교",  deliveryDate: "2026-02-06", modelNames: "SLD-0725,SLC-0604",      imageUrl: "/images/delivery/화성반월고등학교_20260226.jpg" },
  { id: 26, schoolName: "장자중학교",        deliveryDate: "2026-02-06", modelNames: "SLD-0773-B,SLC-0657-L",  imageUrl: "/images/delivery/장자중학교_20260226.jpg" },
  { id: 25, schoolName: "이매고등학교",      deliveryDate: "2026-02-05", modelNames: "SLD-0725,SLC-0657-L",    imageUrl: "/images/delivery/이매고등학교_20260205.jpg" },
  { id: 24, schoolName: "신봉고등학교",      deliveryDate: "2026-02-05", modelNames: "SLD-0773,SLC-0657-L",    imageUrl: "/images/delivery/신봉고등학교_20260205.jpg" },
  { id: 23, schoolName: "도농고등학교",      deliveryDate: "2026-02-05", modelNames: "SLD-0725,SLC-0604",      imageUrl: "/images/delivery/도농고등학교_20260205.jpg" },
  { id: 22, schoolName: "광명북초등학교",    deliveryDate: "2026-02-05", modelNames: "SLD-0773C,SLC-0655",     imageUrl: "/images/delivery/광명북초등학교_20260205.jpg" },
  { id: 21, schoolName: "안양외국어고등학교", deliveryDate: "2026-02-04", modelNames: "SLD-0757-B,SLC-0657",   imageUrl: "/images/delivery/안양외국어고등학교_20260204.jpg" },
  { id: 20, schoolName: "서울봉은초등학교", deliveryDate: "2026-02-02", modelNames: "SLD-0773,SLC-0653",      imageUrl: "/images/delivery/서울봉은초등학교_20260202.jpg" },
  { id: 19, schoolName: "고암중학교",       deliveryDate: "2026-02-02", modelNames: "SLD-0773,SLC-0653",      imageUrl: "/images/delivery/고암중학교_20260202.jpg" },
  { id: 18, schoolName: "인천보건고등학교", deliveryDate: "2026-01-30", modelNames: "SLD-0757-B,SLC-0657",    imageUrl: "/images/delivery/인천보건고등학교_20260130.jpg" },
  { id: 17, schoolName: "서울가곡초등학교", deliveryDate: "2026-01-28", modelNames: "SLD-0714,SLC-0653",      imageUrl: "/images/delivery/서울가곡초등학교_20260128.jpg" },
  { id: 16, schoolName: "만수북중학교",     deliveryDate: "2026-01-27", modelNames: "SLD-0773,SLC-0657",      imageUrl: "/images/delivery/만수북중학교_20260127.jpg" },
  { id: 15, schoolName: "화접중학교",       deliveryDate: "2026-01-23", modelNames: "SLD-0714-C,SLC-0657",    imageUrl: "/images/delivery/화접중학교_20260123.jpg" },
  { id: 14, schoolName: "부천중앙초등학교", deliveryDate: "2026-01-23", modelNames: "SLD-0773,SLC-0657",      imageUrl: "/images/delivery/부천중앙초등학교_20260123.jpg" },
  { id: 13, schoolName: "용인초등학교",     deliveryDate: "2026-01-22", modelNames: "SLD-0773,SLC-0656",      imageUrl: "/images/delivery/용인초등학교_20260122.jpg" },
  { id: 11, schoolName: "심학고등학교",     deliveryDate: "2026-01-16", modelNames: "SLD-0773C-B,SLC-0657",   imageUrl: "/images/delivery/심학고등학교_20260116.jpg" },
  { id: 10, schoolName: "마석중학교",       deliveryDate: "2026-01-16", modelNames: "SLD-0714C,SLC-0656",     imageUrl: "/images/delivery/마석중학교_20260116.jpg" },
  { id: 8,  schoolName: "다산한강중학교",   deliveryDate: "2026-01-14", modelNames: "SLD-0725,SLC-0657-L",    imageUrl: "/images/delivery/다산한강중학교_20260114.jpg" },
  { id: 7, schoolName: "원흥중학교",       deliveryDate: "2026-01-08", modelNames: "SLD-0773C,SLC-0657-L",   imageUrl: "/images/delivery/원흥중학교_20260108.jpg" },
  { id: 6, schoolName: "단원고등학교",     deliveryDate: "2025-01-13", modelNames: "SLD-0757-B,SLC-0657",    imageUrl: "/images/delivery/단원고등학교_20250113.jpg" },
  { id: 5, schoolName: "판교중학교",       deliveryDate: "2025-01-13", modelNames: "SLD-0725,SLC-0653",      imageUrl: "/images/delivery/판교중학교_20250113.jpg" },
  { id: 4, schoolName: "고촌중학교",       deliveryDate: "2025-01-09", modelNames: "SLD-0773-B,SLC-0653",    imageUrl: "/images/delivery/고촌중학교_20250109.jpg" },
  { id: 3, schoolName: "버들개초등학교",   deliveryDate: "2025-01-07", modelNames: "SLD-0773,SLC-0653",      imageUrl: "/images/delivery/버들개초등학교_20250107.jpg" },
  { id: 2, schoolName: "시흥장현초등학교", deliveryDate: "2025-01-07", modelNames: "SLD-0773,SLC-0656",      imageUrl: "/images/delivery/장현초등학교_20250107.jpg" },
  { id: 1, schoolName: "잠원중학교",       deliveryDate: "2025-01-07", modelNames: "SLD-0714C-B,SLC-0657-L", imageUrl: "/images/delivery/잠원중학교_20250107.jpg" },
];

function modelLabel(model: string): string {
  const m = model.trim();
  if (m === "SLC-8") return `수능 감독관용 걸상 ${m}`;
  if (m === "SLD-2712-A" || m === "SLD-2413-A") return `스탠딩책상 ${m}`;
  if (m.startsWith("SLD-")) return `학생용책상 ${m}`;
  if (m.startsWith("SLC-")) return `교실용걸상 ${m}`;
  return m;
}

export default function DeliveryCases() {
  useSEO({
    title: "납품사례 | 전국 학교 책걸상 납품 실적 - (주)성림교구",
    description: "전국 초·중·고등학교 학교 책상·걸상 납품 실적. 74개교 이상 납품 완료. 성림교구의 학교 가구 납품 현장을 확인하세요.",
    canonical: "https://www.sunglim.co.kr/delivery",
  });
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = DELIVERY_CASES.filter(
    (c) =>
      c.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.modelNames.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <div className="bg-secondary/30 pt-12 pb-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">납품사례</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            전국 초·중·고등학교에 납품된 성림교구의 실적을 확인하세요.
          </p>
        </div>
      </div>

      <section className="py-12 bg-background min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-end mb-10">
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
              <input
                type="text"
                placeholder="학교명 또는 모델명 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-card border-2 border-border rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence>
                {filtered.map((c) => (
                  <motion.div
                    key={c.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] bg-secondary/30 overflow-hidden relative">
                      {c.imageUrl ? (
                        <img
                          src={`${import.meta.env.BASE_URL}${c.imageUrl.replace(/^\//, "")}`}
                          alt={c.schoolName}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Building2 className="w-16 h-16 text-muted-foreground/30" />
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-lg text-foreground mb-3">{c.schoolName}</h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CalendarDays className="w-4 h-4 text-primary shrink-0" />
                          <span>{c.deliveryDate}</span>
                        </div>
                        <div className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Package className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="flex flex-col gap-0.5">
                            {c.modelNames.split(",").map((m, i) => (
                              <span key={i}>{modelLabel(m)}</span>
                            ))}
                          </span>
                        </div>
                        {c.note && (
                          <p className="text-xs text-muted-foreground pt-1 border-t border-border">{c.note}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-32">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {searchQuery ? "검색 결과가 없습니다" : "등록된 납품사례가 없습니다"}
              </h3>
              <p className="text-muted-foreground">
                {searchQuery ? "다른 검색어를 입력해보세요." : ""}
              </p>
            </div>
          )}

        </div>
      </section>
    </Layout>
  );
}
