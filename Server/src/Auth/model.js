import mongoose, { mongo } from "mongoose";

const refreshTokenSchema = new mongoose.Schema({
    user_id : {
        type : mongoose.Schema.Types.ObjectId,
        required : true
    },
    token : {
        type : String,
        required : true
    },
    uid : {
        type : String,
        required : true
    },
    revoked_at : {
        type : String,
        required : false // we dont need it at the time of creation
    },
    expires_at : {
        type : Date,
        required : true 
    }
} , {timestamps : true} );

refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const RefreshToken = mongoose.model("RefreshToken" , refreshTokenSchema);

export default RefreshToken;