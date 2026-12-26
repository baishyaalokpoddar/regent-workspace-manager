/* Observe only the conversation URL and page title, never message contents. */
let lastURL='',lastTitle='';function detect(){const url=location.href,title=document.title;if(url===lastURL&&title===lastTitle)return;const visit=url!==lastURL;lastURL=url;lastTitle=title;chrome.runtime.sendMessage({type:'detect',url,title,visit}).catch(()=>{});}
detect();setInterval(detect,1500);window.addEventListener('popstate',detect);document.addEventListener('visibilitychange',()=>{if(!document.hidden)detect();});
