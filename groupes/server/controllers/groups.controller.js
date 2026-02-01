const path = require('path');


module.exports.home = (_,res) =>  {
  const options = { root : 'public' };
  res.sendFile(path.join('html','groups.html'), options);
};