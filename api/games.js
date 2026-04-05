module.exports = (req, res) => {

 const now = new Date();

 function addMinutes(min){
   const d = new Date(now);
   d.setMinutes(d.getMinutes() + min);
   return d.toISOString();
 }

 res.status(200).json({
   games: [
     {
       home: "Molinense",
       away: "UCAM Murcia B",
       time: addMinutes(90)
     },
     {
       home: "Time A",
       away: "Time B",
       time: addMinutes(120)
     }
   ]
 });

};
