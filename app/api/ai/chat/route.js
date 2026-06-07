import { NextResponse } from 'next/server';

export async function POST(req) {
  const { history } = await req.json();
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return NextResponse.json({ reply: 'APIキーが未設定' });
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST', headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01'},
    body: JSON.stringify({model:'claude-haiku-4-5-20251001',max_tokens:1024,system:'あなたは職場のコミュニケーションと口しま共感ぽ建設的アイスを提供してください',messages:history})
  });
  const d=await res.json();
  return NextResponse.json({reply:d.content?.[0]?.text||'广え発生'});
}
