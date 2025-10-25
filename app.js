const http = require('http')
const os = require('os')
const process = require('process')
const url = require("url");

//format bytes to readable format
function formateBytes(bytes, decimal = 2){
    if(bytes === 0) return '0 bytes';
    const k= 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
    const i = Math.floor(Math.log(bytes)/Math.log(k)) 
    return parseFloat((bytes/Math.pow(k,i))).toFixed(decimal)+' ' +sizes[i]
}
//format seconds to readable time
function formatTime(seconds){
    const days = Math.floor(seconds/(3600*24));
    const hours = Math.floor((seconds % (3600 * 24))/3600);
    const minutes = Math.floor((seconds%3600)/60);
    const remainingSeconds = Math.floor((seconds % 60));
    return `${days}d ${hours}h ${minutes}m ${remainingSeconds}s`;
}

//get cpu info

const getCpuInfo = () => {
    const model = os.cpus()[0].model;
    const cores = os.cpus().length;
    const architecture = os.arch();
    const loadAvg = os.loadavg();


    return({
        model, cores, architecture, loadAvg
    });
}
// getCpuInfo();


//get memory info

const getMemoryInfo = ()=>{
    const total = formateBytes(os.totalmem());
    const free = formateBytes(os.freemem());
    const usage = ((1-os.freemem()/os.totalmem())*100).toFixed(2)+'%';
    // console.log({
    //   total,
    //   free,
    //   usage,
    // });
    return{
        total, free, usage
    }
    
}
// getMemoryInfo();

//get os info

const getOsInfo= ()=> {
    const platform = os.platform();
    const type = os.type();
    const release = os.release();
    const hostname = os.hostname();
    const upTime = formatTime(os.uptime());
    return({
      type,
      platform,
      release,
      hostname,
      upTime,
    });
}
// getOsInfo()

//get user info

const getUserInfo = () =>{
    const user = os.userInfo();
    return user;
}
// getUserInfo();

//get network info

const getNetworkInfo = () => {
    const network = os.networkInterfaces();
    return network;
}
// getNetworkInfo();

//get processes info
const getProcessInfo = () =>{
    const pid = process.pid;
    const title = process.title;
    return({pid, title});
}
// getProcessInfo();

const server = http.createServer((req, res) => {
    const parseUrl = url.parse(req.url, true);
    res.setHeader("Content-Type", "application/json")
    if (parseUrl.pathname === "/") {
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          name: "SysView-System Info Api",
          description: "Access system stats via simple JSON Routes",
          routes: ["/cpu", "/memory","/os", "/user", "/process", "/network"],
        })
      );
    } else if (parseUrl.pathname === "/cpu") {
        res.end(JSON.stringify(getCpuInfo(), null, 2))
    } else if (parseUrl.pathname === "/memory") {
        res.end(JSON.stringify(getMemoryInfo(), null, 2));
    } else if (parseUrl.pathname === "/os") {
        res.end(JSON.stringify(getOsInfo(), null, 2));
    } else if (parseUrl.pathname === "/user") {
        res.end(JSON.stringify(getUserInfo(), null, 2));
    } else if (parseUrl.pathname === "/process") {
        res.end(JSON.stringify(getProcessInfo(), null, 2));
    } else if (parseUrl.pathname === "/network") {
        res.end(JSON.stringify(getNetworkInfo(), null, 2));
    } else{
        res.statusCode = 404;
        res.end(JSON.stringify({
            error: "Not found"
        }))
    }
})

server.listen(3000, ()=>{
    console.log("Sever is running at PORT : 3000");
    
})
