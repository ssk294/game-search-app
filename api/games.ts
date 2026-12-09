export default async function handler(req: any, res: any) {
    const apiKey = process.env.RAWG_API_KEY;
  
    const { genres, tags, ordering, dates, platforms, page } = req.query;
  
    const apiUrl = `https://api.rawg.io/api/games?key=${apiKey}&genres=${genres}&tags=${tags}&ordering=${ordering}&dates=${dates}&platforms=${platforms}&page_size=40&page=${page ?? 1}`;
  
    try{
    const response = await fetch(apiUrl);

    if(!response.ok){
        res.status(response.status).json({error: 'RAWG request failed'});
        return;
    }

      const data = await response.json();
      res.status(200).json(data);

    }catch{
      res.status(502).json({error: 'RAWG unreachable'});
    }
  }