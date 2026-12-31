'use client';

import { useTranslation } from 'react-i18next';
import { useChangeLocale } from '@/components/useChangeLocale';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function LanguageChanger() {
  const { i18n } = useTranslation();
  const currentLocale = i18n.language;
  const handleChange = useChangeLocale();

  return (
    <Select value={currentLocale} onValueChange={handleChange}>
      <SelectTrigger className="w-[120px] border-2 border-white rounded-[40px] text-white">
        <SelectValue placeholder="Language"/>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="pt">Português</SelectItem>
      </SelectContent>
    </Select>

  );
}