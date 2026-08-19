"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type University = {
  id: number;
  university_name: string;
  city: string;
  direction_code: string | null;
  direction_name: string | null;
  budget_places: string | null;
  tuition_price: string | null;
  transfer_accepts_spo: string | null;
  transfer_conditions: string | null;
  website_url: string | null;
  admission_page_url: string | null;
  notes: string | null;
};

export default function Home() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase
        .from("universities")
        .select("*")
        .order("city", { ascending: true });

      if (error) {
        setError(error.message);
      } else {
        setUniversities(data || []);
      }
      setLoading(false);
    }

    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">🎓 SPO Transfer</h1>
          <p className="text-slate-300">
            Вузы с бюджетными местами и путями перевода для студентов СПО
          </p>
        </div>

        {loading && (
          <p className="text-center text-slate-400">Загрузка данных...</p>
        )}

        {error && (
          <p className="text-center text-red-400">Ошибка загрузки: {error}</p>
        )}

        {!loading && !error && universities.length === 0 && (
          <p className="text-center text-slate-400">Данные пока не добавлены.</p>
        )}

        <div className="grid gap-4">
          {universities.map((uni) => (
            <div
              key={uni.id}
              className="bg-slate-800/60 border border-slate-700 rounded-xl p-5 hover:border-slate-500 transition-colors"
            >
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h2 className="text-xl font-semibold">{uni.university_name}</h2>
                  <p className="text-slate-400 text-sm">{uni.city}</p>
                </div>
                {uni.transfer_accepts_spo && (
                  <span className="text-xs bg-emerald-600/30 text-emerald-300 px-2 py-1 rounded-full">
                    Перевод со СПО: {uni.transfer_accepts_spo}
                  </span>
                )}
              </div>

              <div className="mt-3 text-sm text-slate-300 space-y-1">
                {uni.direction_name && (
                  <p>
                    <span className="text-slate-500">Направление:</span>{" "}
                    {uni.direction_code} — {uni.direction_name}
                  </p>
                )}
                {uni.budget_places && (
                  <p>
                    <span className="text-slate-500">Бюджетные места:</span>{" "}
                    {uni.budget_places}
                  </p>
                )}
                {uni.tuition_price && (
                  <p>
                    <span className="text-slate-500">Стоимость:</span>{" "}
                    {uni.tuition_price} ₽/год
                  </p>
                )}
                {uni.transfer_conditions && (
                  <p>
                    <span className="text-slate-500">Условия перевода:</span>{" "}
                    {uni.transfer_conditions}
                  </p>
                )}
              </div>

              <div className="mt-4 flex gap-3 text-sm">
                {uni.website_url && (
                  <a
                    href={uni.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    Сайт вуза →
                  </a>
                )}
                {uni.admission_page_url && (
                  <a
                    href={uni.admission_page_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    Приёмная комиссия →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-xs mt-10">
          Проект в рамках Vibeathon 2026
        </p>
      </div>
    </main>
  );
}
