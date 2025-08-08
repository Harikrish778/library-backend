const db=process.env.db
const mongoose=require('mongoose')

mongoose.connect(db).then(res=>{
    console.log('Server connected to database')
}).catch(err=>{
    console.log(err)
})

