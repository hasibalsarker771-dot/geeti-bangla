// Asks for the owner's e-mail settings and keeps them only on this computer.
const fs=require('fs'),path=require('path'),rl=require('readline/promises').createInterface({input:process.stdin,output:process.stdout});
(async()=>{const f=path.join(__dirname,'data','config.json');fs.mkdirSync(path.dirname(f),{recursive:true,mode:0o700});
console.log('\nগীতি setup / সেটআপ\nThe login codes are sent from a Gmail address. Make an "App password" at https://myaccount.google.com/apppasswords\n(needs 2-Step Verification). Do not use your normal Gmail password.\n');
const user=(await rl.question('Gmail address that sends the codes (blank = skip for now): ')).trim(),pass=user?(await rl.question('App password (16 letters): ')).replace(/\s/g,''):'';
const admin=(await rl.question(`Your own e-mail, for approving uploads [${user}]: `)).trim()||user;rl.close();
fs.writeFileSync(f,JSON.stringify({port:8080,adminEmail:admin,smtp:user?{host:'smtp.gmail.com',port:465,user,pass}:null},null,1),{mode:0o600});console.log('Saved.\n')})();
