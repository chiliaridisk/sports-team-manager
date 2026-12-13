import { match } from "node:assert";
import { PlayerStat,IPlayerStat } from "../models/PlayerStat";

//ti ferno sti thesi ton Id's
const populateFields = [
    { path: 'player', select: 'jerseyNumber position', populate: { path: 'user', select: 'name' } },
    { path: 'match', select: 'opponent date' },
];

export const playerStatRepository = {
    //all stats of player (recently first)
        findByPlayer: async (playerId: string) => {
        return PlayerStat.find({ player: playerId })
            .sort({ createdAt: -1 })
            .populate(populateFields);
    },

    findByMatch: async (matchId: string) => {
        return PlayerStat.find({match: matchId}).populate(populateFields);
    },

    findById: async (id: string) => {
        return PlayerStat.findById(id).populate(populateFields);
    },

    create: async (data: Partial<IPlayerStat>) => {
        return PlayerStat.create(data);
    },

    update: async (id: string, data: Partial<IPlayerStat>) => {
        return PlayerStat.findByIdAndUpdate (id ,data ,{
            returnDocument: 'after',
            runValidators: true ,
        }).populate(populateFields);
    } ,

    
    delete: async (id: string) => {
        return PlayerStat.findByIdAndDelete(id);
    }
};