require('./style.css');
const logo = require('./logo.png');
require ('./style.scss');
require ('./style.less');

console.log('HW34 Webpack project is running!');

const img = document.createElement('img');
img.src = logo;
document.body.appendChild(img);