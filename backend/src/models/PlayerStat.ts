import {Schema ,model , Types} from 'mongoose';
import { Player } from './Player';


//Interface 
export interface IPlayerStat {
    player:Types.ObjectId;
    match:Types.ObjectId;
    minutes:number;
    points:number;
    rebounds:number;
    assists:number;
    createdBy:Types.ObjectId;
}

//Schema
const playerStatSchema = new Schema<IPlayerStat> (
    {
        player : {type: Schema.Types.ObjectId, ref:'Player' , required: true} ,
        match: { type: Schema.Types.ObjectId, ref: 'Match', required: true },
        minutes: {type:Number , default: 0, min: 0, max:60},
        points: {type:Number , default: 0, min: 0},
        rebounds: {type:Number , default: 0, min:0},
        assists: {type:Number , default:0 , min:0},
        createdBy : {type:Schema.Types.ObjectId, ref: 'User' , required: true},


    },
    {timestamps: true}
);

playerStatSchema.index({player: 1 , match: 1} , {unique: true});

export const PlayerStat = model<IPlayerStat>('PlayerStat' , playerStatSchema);