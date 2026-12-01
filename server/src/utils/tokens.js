import jwt from 'jsonwebtoken'; import crypto from 'node:crypto';
export const accessToken=(user)=>jwt.sign({sub:user.id,role:user.role},process.env.JWT_ACCESS_SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRES_IN||'15m'});
export const refreshToken=(user)=>jwt.sign({sub:user.id,nonce:crypto.randomUUID()},process.env.JWT_REFRESH_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN||'7d'});
export const tokenHash=(token)=>crypto.createHash('sha256').update(token).digest('hex');
export const cookieOptions=()=>{const prod=process.env.NODE_ENV==='production';return {httpOnly:true,secure:prod,sameSite:prod?'none':'lax',path:'/api/auth',maxAge:7*24*60*60*1000};};
