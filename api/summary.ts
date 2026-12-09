import { GoogleGenAI } from '@google/genai';

const MODELS = ['gemini-flash-lite-latest', 'gemini-flash-latest'];

const generateSummary = async (ai: GoogleGenAI, prompt: string) => {
    for (const model of MODELS) {
        try {
            return await ai.models.generateContent({ model, contents: prompt });
        } catch (error) {
            const isBusyOrLimited = /503|429/.test(String(error));
            if (!isBusyOrLimited) throw error;
        }
    }
    throw new Error('all models busy');
};

export default async function handler(req: any, res: any){
    const { id } = req.query;

    if (!id || !/^\d+$/.test(String(id))){
        res.status(400).json({ error: 'id must be a number' });
        return;
    }

    try{

        const rawgKey = process.env.RAWG_API_KEY;
        const rawgRes = await fetch(`https://api.rawg.io/api/games/${id}?key=${rawgKey}`);

        if(!rawgRes.ok) {
            res.status(502).json({ error: 'RAWG request failed' });
            return;
        }

        const game = await rawgRes.json();
        const description: string | undefined = game.description_raw;

        if (!description){
            res.status(200).json({ summary: null });
            return;
        }

        const ai = new GoogleGenAI({});

        const prompt = `あなたはゲーム紹介ライターです。以下の「ゲーム情報」だけを根拠に、どんなゲームかを説明してください。
        - 全体で100文字以内、1～2文でまとめる
        - 情報に書かれていないことは書かない
        - 改行は使わない
        - 分からない部分は、無理に補わない

        【ゲーム名】${game.name}
        【ゲーム情報】
        ${description.slice(0,3000)}`;

        const response = await generateSummary(ai, prompt);

        res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=3600');
        res.status(200).json({ summary: response.text ?? null });
    } catch (error){
        console.error(error);
        res.status(500).json({ error: 'summary failed' });
    }
}