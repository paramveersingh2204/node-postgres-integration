const db = require('../db/queries');

async function getUsernames(req,res) {
    const usernames = await db.getAllUsernames();
    console.log('Usernames: ',usernames);
    res.render('main',{title: 'Displaying all Users', usernames: usernames});
}

async function createUsernameGet(req,res) {
    res.render('form',{title: 'New User'});
}

async function createUsernamePost(req,res) {
    await db.insertUsername(req.body.username);
    res.redirect('/');
}

module.exports = {
    getUsernames,
    createUsernameGet,
    createUsernamePost
};