import type { FavoriteGame } from '../components/FavoritePages';

const dummyFavorites: FavoriteGame[] = [
    { title: 'A', image: '', desc: '', genreIds: ['4', '5'], tags: ['Singleplayer', 'Atmospheric'] },
    { title: 'B', image: '', desc: '', genreIds: ['4'], tags: ['Singleplayer', 'Multiplayer'] },
    { title: 'C', image: '', desc: '', genreIds: ['5', '51'], tags: ['Singleplayer'] },
    { title: 'D', image: '', desc: '', genreIds: ['4', '51'] },
];

export function analyzeFavorites(){
    const genreCounts: Record<string, number> = {}
    const tagCounts: Record<string, number> = {}

        for (const game of dummyFavorites){
            for (const id of game.genreIds){

                if (genreCounts[id] === undefined){
                        genreCounts[id] = 1;
                } else {
                        genreCounts[id] += 1;       
                }
                }
                if(game.tags){
                    for (const tag of game.tags){
                        if(tagCounts[tag] === undefined){
                            tagCounts[tag] = 1;
                        } else {
                            tagCounts[tag] +=1;
                        }
                    }
                }
                    }
        console.log(genreCounts);
        console.log(tagCounts);
    } 
analyzeFavorites();