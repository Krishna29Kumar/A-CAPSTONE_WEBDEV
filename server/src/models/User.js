import mongoose from 'mongoose';
const userSchema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:80},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true,select:false},role:{type:String,enum:['user','admin'],default:'user'},refreshTokenHash:{type:String,select:false}},{timestamps:true});
userSchema.set('toJSON',{transform(_doc,ret){delete ret.password;delete ret.refreshTokenHash;return ret;}});
export default mongoose.model('User',userSchema);
