const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET||'devsecret';
module.exports = function(req,res,next){
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({error:'No token'});
  const token = h.split(' ')[1];
  try{ req.user = jwt.verify(token, secret); next(); }catch(e){ res.status(401).json({error:'Invalid token'}); }
}