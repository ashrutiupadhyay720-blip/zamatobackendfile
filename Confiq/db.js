const Sequelize = require('sequelize');

const db = new Sequelize('mysql://root:fpOOpyZcPCgQGKBgOwniciqfeWZKrsTk@tokaido.proxy.rlwy.net:50284/railway', {
  
  dialect: 'mysql',
  logging: false,
});

 

module.exports = db;