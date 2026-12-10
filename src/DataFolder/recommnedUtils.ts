import type { FavoriteGame } from '../components/FavoritePages';

const dummyFavorites: FavoriteGame[] = [
    { title: 'A', image: '', desc: '', genreIds: ['4', '5'], tags: ['Singleplayer', 'Atmospheric'] },
    { title: 'B', image: '', desc: '', genreIds: ['4'], tags: ['Singleplayer', 'Multiplayer'] },
    { title: 'C', image: '', desc: '', genreIds: ['5', '51'], tags: ['Singleplayer'] },
    { title: 'D', image: '', desc: '', genreIds: ['4', '51'] },
];

export function analyzeFavorites(){
    const genreCounts: Record<string, number> = {}

        for (const game of dummyFavorites){
            for(const id of game.genreIds){
                console.log(id);
            }
        }
    
}
analyzeFavorites();