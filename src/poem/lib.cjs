const fs=require('fs'),read=f=>fs.readFileSync('src/'+f,'utf8'),r=n=>read('poem/'+n+'.js');
function lib(){
 const graphics=read('graphics.js'),base=read('concert/core.js');
 const alive=read('concert/biology.js'),faces=read('concert/choir.js'),light=read('concert/optics.js');
 const resources={models:['photon','electron','frustule'].map(n=>fs.readFileSync('src/poem/'+n+'.bin').toString('base64'))};
 for(let [k,file] of Object.entries({vert:'actor.vert',surface:'actor.frag',quad:'plane.vert',sky:'horizon.frag',copy:'screen.frag',post:'optics.frag'}))resources[k]=read('poem/'+file);
 const parts=['screen','backup','drawing','spectra','gate','signals','worlds','echo','paperworld','swordsman','ink','nib','studio','garden','perception','photons','prologue','kindred','ecology','resonance','thresholds','reprise','mirrors','alive','singing','constellations','codex','parallax','seaSky','oratorio','spectrum','sameSky','matter','currents','oneMoment','score'].map(r);
 return [graphics,'let W=1600,H=900,D=1,S=900;',base,'const poses='+read('poem/choreo.json')+';', 'const spectralData='+read('poem/stage3d.json')+';\nObject.assign(spectralData,'+read('poem/vertical.json')+');', 'const meshData='+read('poem/brush.json')+';','const resources='+JSON.stringify(resources)+';',alive,faces,light,...parts].join('\n');
}
module.exports={lib,read};

