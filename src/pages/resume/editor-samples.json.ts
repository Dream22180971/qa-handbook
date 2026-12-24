import type { APIRoute } from 'astro';
import { RESUME_TEMPLATES } from '../../data/resume-templates';

export const GET: APIRoute = () => {
  const samples = Object.fromEntries(RESUME_TEMPLATES.map((tpl) => [tpl.id, tpl.samples]));
  return new Response(JSON.stringify({ samples }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
