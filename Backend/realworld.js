const fs = require('fs').promises;
const fetch = require('node-fetch');
const { json } = require('stream/consumers');

async function processer(userId){
    try{
        const user = {id:userId, name:'AdityaRaj79391'};
        console.log ('Fetched user:',user.name);
        const response = await fetch (`https://api.github.com/users/${user.name.toLowerCase()}`);

        const githubdata = await response.json();

        console.log('Github ID: ',githubdata.id);
        console.log ('Github Bio:', githubdata.bio || 'No bio');
        await fs.writeFile ('user-data.txt', JSON.stringify({user,githubdata}));
        console.log('Data saved');
    }
    catch(err){
        console.log('Error: ',err.message);
    }
}
processer();