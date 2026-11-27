export function notFound(_req,res){res.status(404).json({success:false,message:'Route not found'});}
export function errorHandler(err,_req,res,_next){console.error(err);const status=err.status|| (err.code===11000?409:500);res.status(status).json({success:false,message:err.code===11000?'A record with that value already exists':err.message||'Something went wrong',errors:err.errors||[]});}
