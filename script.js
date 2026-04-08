Ctime=document.querySelector("#Ctime")
Cdate=document.querySelector("#Cdate")
Cday=document.querySelector("#Cday")
Cdate.innerHTML='';
Cday.innerHTML='';
setInterval(()=>{
    let hr,min,sec,status;
    let dateobj = new Date()
    hr = dateobj.getHours();
    status = hr <= 12 ? 'AM' : 'PM';
    hr = hr%12
    min = dateobj.getMinutes();
    sec = dateobj.getSeconds();
    hr = hr < 10 ? `0${hr}` : hr;
    min = min < 10 ? `0${min}` : min;
    sec = sec < 10 ? `0${sec}` : sec;
    Ctime.innerHTML = `${hr} : ${min} : ${sec} ${status}`; 
},1000);
let dateobj=new Date();
Cdate.innerHTML = dateobj.toLocaleDateString();
const days={
    0:"Sunday",
    1:"Monday",
    2:"Tuesday",
    3:"Wednesday",
    4:"Thursday",
    5:"Friday",
    6:"Saturday",
};
Cday.innerHTML = days[dateobj.getDay()];
