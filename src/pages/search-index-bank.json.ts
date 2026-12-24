import type { APIRoute } from 'astro';
import { BANK_SECTIONS } from '../data/interview-bank';

export const GET: APIRoute = () => {
  const items = BANK_SECTIONS.flatMap((section) =>
    section.questions.map((question) => ({
      type: '面试题',
      title: question.question.replace('【2026】', '').trim(),
      url: `/interview/bank/${section.part === 1 ? '' : `${section.part}/`}#q-${question.id}`,
      text: `面试题 笔试题 八股 ${section.title} 考察点 ${question.focus} 参考答法 ${question.answer} 追问 ${question.followup} 扣分 ${question.pitfall}`,
    })),
  );

  return new Response(JSON.stringify({ items }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
