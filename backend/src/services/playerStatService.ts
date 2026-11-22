import { playerStatRepository } from '../repositories/playerStatRepository';
import { playerRepository } from '../repositories/playerRepository';
import { matchRepository } from '../repositories/matchRepository';
import { HttpError } from './authService';
import { IPlayerStat } from '../models/PlayerStat';
import { IPlayer } from '../models/Player';
import { match } from 'node:assert';

type Requester = {id:string; role: string};

const checkAccess = async (playerId: string, requester: Requester) => {
    if(requester.role === 'admin') return;

    const me = await playerRepository.findByUserId(requester.id);
    if (!me || String(me.id) !== playerId) {
        throw new HttpError(403 , 'Access denied');
    }
};

export const playerStatService = {
    //Statistika ενος παίκτη
    getByPlayer: async (playerId: string, requester:Requester) => {
        await checkAccess(playerId, requester);
        return playerStatRepository.findByPlayer(playerId);
    },

    getByMatch: async (matchId: string) => {
        return playerStatRepository.findByMatch(matchId);
    },

    getAverages: async (playerId: string, requester: Requester) => {
        await checkAccess(playerId, requester);
        const stats = await playerStatRepository.findByPlayer(playerId);

        const games = stats.length;
        if (games === 0) {
            return {games: 0, minutes:0, points:0, rebounds:0, assists: 0};
        }

        //total of every stat
        const total = stats.reduce(
            (sum, s) => ({
                minutes: sum.minutes + s.minutes,
                 points: sum.points + s.points,
                rebounds: sum.rebounds + s.rebounds,
                assists: sum.assists + s.assists,
            }),

            {minutes: 0, points:0 , rebounds:0 , assists:0}
        );


        const avg = (n: number) => Math.round ((n / games) * 10) / 10;

        return {
            games,
            minutes: avg(total.minutes),
            points: avg(total.points),
            rebounds: avg(total.rebounds),
            assists: avg(total.assists),
        };

    },

    //Create(admin)

    create: async (data: Partial<IPlayerStat> ,userId: string) => {
        const player = await playerRepository.findById(String(data.player));

        if (!player) {
            throw new HttpError(404 , 'Player not found');
        }

        const match = await matchRepository.findById(String(data.match));
        if(!match) {
            throw new HttpError(404, 'Not Found a Match');
        }


        try {
            return await playerStatRepository.create({...data , createdBy:userId as any});
        } catch (error: any) {
            if (error.code === 11000) {
                throw new HttpError(409, 'Stats already exist for this playe and this match');
            }

            throw error;
        }

    },


    update: async (id: string , data: Partial<IPlayerStat>) => {
        const { player , match, createdBy, ...safeData} = data;
        const stat = await playerStatRepository.update(id, safeData);
        if (!stat) {
            throw new HttpError(404 , 'Stat not found');
        }
        return stat;
    },

    delete: async (id:string) => {
        const stat = await playerStatRepository.delete(id);
        if (!stat) {
            throw new HttpError(404, 'Stat not found');
        }
    }
};